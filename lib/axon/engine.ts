import * as THREE from 'three'

import { QUAD_VS } from './glsl/chunks'
import {
  FLUID_ADVECTION_FS,
  FLUID_BASE_VS,
  FLUID_CLEAR_FS,
  FLUID_CURL_FS,
  FLUID_DISPLAY_FS,
  FLUID_DIVERGENCE_FS,
  FLUID_GRADIENT_FS,
  FLUID_PRESSURE_FS,
  FLUID_SPLAT_FS,
  FLUID_VORTICITY_FS,
} from './glsl/fluid'
import { BEHAVIOR_FS, COPY_FS, POINTS_FS, POINTS_VS } from './glsl/particles'

const FLUID = {
  SIM: 256,
  DYE: 512,
  VELOCITY_DISSIPATION: 0.98,
  DENSITY_DISSIPATION: 0.97,
  PRESSURE_DISSIPATION: 0.95,
  PRESSURE_ITERATIONS: 5,
  CURL: 30,
} as const

export interface EngineBridge {
  scrollProgress: number
  targetFocal: {
    rotY: number
    rotX: number
    camX: number
    camY: number
  }
}

export interface AxonEngine {
  dispose: () => void
}

type RenderTargetPair = {
  read: THREE.WebGLRenderTarget
  write: THREE.WebGLRenderTarget
}

function swapPair(pair: RenderTargetPair) {
  const previous = pair.read
  pair.read = pair.write
  pair.write = previous
}

function rangeClamp(value: number, oldMin: number, oldMax: number, newMin: number, newMax: number) {
  const scaled = ((value - oldMin) * (newMax - newMin)) / (oldMax - oldMin) + newMin
  return Math.min(Math.max(scaled, Math.min(newMin, newMax)), Math.max(newMin, newMax))
}

export function createAxonEngine(
  canvas: HTMLCanvasElement,
  bridge?: EngineBridge,
): AxonEngine {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: true,
    powerPreference: 'high-performance',
  })

  const gl = renderer.getContext()
  const isWebGL2 = renderer.capabilities.isWebGL2
  const canFloatFBO = isWebGL2
    ? !!gl.getExtension('EXT_color_buffer_float')
    : !!(gl.getExtension('OES_texture_float') && gl.getExtension('WEBGL_color_buffer_float'))
  const simBufferType = canFloatFBO ? THREE.FloatType : THREE.HalfFloatType

  if (!isWebGL2) {
    gl.getExtension('OES_texture_half_float')
    gl.getExtension('OES_texture_half_float_linear')
  } else {
    gl.getExtension('EXT_color_buffer_half_float')
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  renderer.setPixelRatio(dpr)
  renderer.setClearColor(0x000000, 0)
  renderer.autoClear = false

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  const particleCount = isMobile ? 16384 : 262144
  const texSize = Math.ceil(Math.sqrt(particleCount))

  const stage = { width: window.innerWidth, height: window.innerHeight }
  const pointer = { x: stage.width / 2, y: stage.height / 2 }
  const pointerLast = { x: pointer.x, y: pointer.y }

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, stage.width / stage.height, 0.1, 1000)
  camera.position.set(-1.17, 0, 6)

  const quadScene = new THREE.Scene()
  const quadCamera = new THREE.Camera()
  const quadGeometry = new THREE.PlaneGeometry(2, 2)
  const quadMesh: THREE.Mesh = new THREE.Mesh(quadGeometry, new THREE.MeshBasicMaterial())
  quadMesh.frustumCulled = false
  quadScene.add(quadMesh)

  function blit(material: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) {
    quadMesh.material = material
    renderer.setRenderTarget(target)
    renderer.render(quadScene, quadCamera)
    renderer.setRenderTarget(null)
  }

  // Fluid simulation --------------------------------------------------------
  const simTexel = new THREE.Vector2(1 / FLUID.SIM, 1 / FLUID.SIM)

  function createFluidPair(size: number, filter: THREE.MagnificationTextureFilter): RenderTargetPair {
    const make = () =>
      new THREE.WebGLRenderTarget(size, size, {
        minFilter: filter,
        magFilter: filter,
        format: THREE.RGBAFormat,
        type: THREE.HalfFloatType,
        depthBuffer: false,
        stencilBuffer: false,
      })
    return { read: make(), write: make() }
  }

  const velocityTargets = createFluidPair(FLUID.SIM, THREE.LinearFilter)
  const densityTargets = createFluidPair(FLUID.DYE, THREE.LinearFilter)
  const divergenceTargets = createFluidPair(FLUID.SIM, THREE.NearestFilter)
  const curlTargets = createFluidPair(FLUID.SIM, THREE.NearestFilter)
  const pressureTargets = createFluidPair(FLUID.SIM, THREE.NearestFilter)
  let fluidTarget = new THREE.WebGLRenderTarget(stage.width, stage.height, {
    depthBuffer: false,
    stencilBuffer: false,
  })

  function fluidMaterial(fragmentShader: string, uniforms: Record<string, THREE.IUniform>) {
    return new THREE.ShaderMaterial({
      vertexShader: FLUID_BASE_VS,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    })
  }

  const curlMaterial = fluidMaterial(FLUID_CURL_FS, {
    texelSize: { value: simTexel },
    uVelocity: { value: null },
  })
  const vorticityMaterial = fluidMaterial(FLUID_VORTICITY_FS, {
    texelSize: { value: simTexel },
    uVelocity: { value: null },
    uCurl: { value: null },
    curl: { value: FLUID.CURL },
    dt: { value: 1 / 60 },
  })
  const divergenceMaterial = fluidMaterial(FLUID_DIVERGENCE_FS, {
    texelSize: { value: simTexel },
    uVelocity: { value: null },
  })
  const clearMaterial = fluidMaterial(FLUID_CLEAR_FS, {
    texelSize: { value: simTexel },
    uTexture: { value: null },
    value: { value: FLUID.PRESSURE_DISSIPATION },
  })
  const pressureMaterial = fluidMaterial(FLUID_PRESSURE_FS, {
    texelSize: { value: simTexel },
    uPressure: { value: null },
    uDivergence: { value: null },
  })
  const gradientMaterial = fluidMaterial(FLUID_GRADIENT_FS, {
    texelSize: { value: simTexel },
    uPressure: { value: null },
    uVelocity: { value: null },
  })
  const advectionMaterial = fluidMaterial(FLUID_ADVECTION_FS, {
    texelSize: { value: new THREE.Vector2() },
    uVelocity: { value: null },
    uSource: { value: null },
    dt: { value: 1 / 60 },
    dissipation: { value: 1 },
  })
  const displayMaterial = fluidMaterial(FLUID_DISPLAY_FS, {
    texelSize: { value: simTexel },
    uTexture: { value: null },
  })
  const splatMaterial = fluidMaterial(FLUID_SPLAT_FS, {
    texelSize: { value: simTexel },
    uTarget: { value: null },
    aspectRatio: { value: 1 },
    color: { value: new THREE.Vector3() },
    point: { value: new THREE.Vector2() },
    prevPoint: { value: new THREE.Vector2() },
    radius: { value: 0.25 / 100 },
    uAdd: { value: 1 },
  })

  let lastSplatTime = performance.now()
  const splatTarget = new THREE.Vector2()

  function drawFluidInput(x: number, y: number, dx: number, dy: number, radius: number) {
    const uniforms = splatMaterial.uniforms
    uniforms.uTarget.value = velocityTargets.read.texture
    uniforms.radius.value = radius / 200
    uniforms.aspectRatio.value = stage.width / stage.height
    splatTarget.set(x / stage.width, 1 - y / stage.height)

    const now = performance.now()
    const elapsedSplat = now - lastSplatTime
    lastSplatTime = now
    if (elapsedSplat > 50) uniforms.prevPoint.value.copy(splatTarget)
    else uniforms.prevPoint.value.copy(uniforms.point.value)
    uniforms.point.value.copy(splatTarget)

    uniforms.color.value.set(dx, -dy, 1)
    uniforms.uAdd.value = 1
    blit(splatMaterial, velocityTargets.write)
    swapPair(velocityTargets)

    uniforms.uTarget.value = densityTargets.read.texture
    uniforms.color.value.set(1, 1, 1)
    uniforms.uAdd.value = 1
    blit(splatMaterial, densityTargets.write)
    swapPair(densityTargets)
  }

  function stepFluid() {
    curlMaterial.uniforms.uVelocity.value = velocityTargets.read.texture
    blit(curlMaterial, curlTargets.read)

    vorticityMaterial.uniforms.uVelocity.value = velocityTargets.read.texture
    vorticityMaterial.uniforms.uCurl.value = curlTargets.read.texture
    blit(vorticityMaterial, velocityTargets.write)
    swapPair(velocityTargets)

    divergenceMaterial.uniforms.uVelocity.value = velocityTargets.read.texture
    blit(divergenceMaterial, divergenceTargets.read)

    clearMaterial.uniforms.uTexture.value = pressureTargets.read.texture
    blit(clearMaterial, pressureTargets.write)
    swapPair(pressureTargets)

    pressureMaterial.uniforms.uDivergence.value = divergenceTargets.read.texture
    for (let i = 0; i < FLUID.PRESSURE_ITERATIONS; i++) {
      pressureMaterial.uniforms.uPressure.value = pressureTargets.read.texture
      blit(pressureMaterial, pressureTargets.write)
      swapPair(pressureTargets)
    }

    gradientMaterial.uniforms.uPressure.value = pressureTargets.read.texture
    gradientMaterial.uniforms.uVelocity.value = velocityTargets.read.texture
    blit(gradientMaterial, velocityTargets.write)
    swapPair(velocityTargets)

    advectionMaterial.uniforms.texelSize.value.set(1 / FLUID.SIM, 1 / FLUID.SIM)
    advectionMaterial.uniforms.uVelocity.value = velocityTargets.read.texture
    advectionMaterial.uniforms.uSource.value = velocityTargets.read.texture
    advectionMaterial.uniforms.dissipation.value = FLUID.VELOCITY_DISSIPATION
    blit(advectionMaterial, velocityTargets.write)
    swapPair(velocityTargets)

    advectionMaterial.uniforms.texelSize.value.set(1 / FLUID.DYE, 1 / FLUID.DYE)
    advectionMaterial.uniforms.uVelocity.value = velocityTargets.read.texture
    advectionMaterial.uniforms.uSource.value = densityTargets.read.texture
    advectionMaterial.uniforms.dissipation.value = FLUID.DENSITY_DISSIPATION
    blit(advectionMaterial, densityTargets.write)
    swapPair(densityTargets)

    displayMaterial.uniforms.uTexture.value = densityTargets.read.texture
    blit(displayMaterial, fluidTarget)
  }

  function updatePointerFluid() {
    const travel = Math.hypot(pointer.x - pointerLast.x, pointer.y - pointerLast.y)
    const size = rangeClamp(travel, 0, 5, 0, 60) * (isMobile ? 0.8 : 0.6)
    const delta = rangeClamp(travel, 0, 15, 0, 10)
    if (travel > 0.01) {
      drawFluidInput(
        pointer.x,
        pointer.y,
        (pointer.x - pointerLast.x) * delta,
        (pointer.y - pointerLast.y) * delta,
        size,
      )
    }
    pointerLast.x = pointer.x
    pointerLast.y = pointer.y
  }

  // GPGPU particle simulation -----------------------------------------------
  function createSimTarget() {
    return new THREE.WebGLRenderTarget(texSize, texSize, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      type: simBufferType,
      depthBuffer: false,
      stencilBuffer: false,
    })
  }

  const positionTargets: RenderTargetPair = { read: createSimTarget(), write: createSimTarget() }

  const originData = new Float32Array(texSize * texSize * 4)
  const attribData = new Float32Array(texSize * texSize * 4)
  for (let i = 0; i < texSize * texSize; i++) {
    originData[i * 4 + 0] = Math.random() * 2 - 1
    originData[i * 4 + 1] = Math.random() * 2 - 1
    originData[i * 4 + 2] = Math.random() * 2 - 1
    originData[i * 4 + 3] = 0
    attribData[i * 4 + 0] = Math.random()
    attribData[i * 4 + 1] = Math.random()
    attribData[i * 4 + 2] = Math.random()
    attribData[i * 4 + 3] = Math.random()
  }

  const originTexture = new THREE.DataTexture(
    originData,
    texSize,
    texSize,
    THREE.RGBAFormat,
    THREE.FloatType,
  )
  originTexture.minFilter = THREE.NearestFilter
  originTexture.magFilter = THREE.NearestFilter
  originTexture.needsUpdate = true

  const attribTexture = new THREE.DataTexture(
    attribData,
    texSize,
    texSize,
    THREE.RGBAFormat,
    THREE.FloatType,
  )
  attribTexture.minFilter = THREE.NearestFilter
  attribTexture.magFilter = THREE.NearestFilter
  attribTexture.needsUpdate = true

  const projMatrix = new THREE.Matrix4()
  const normalMatrix = new THREE.Matrix4()
  const modelMatrix = new THREE.Matrix4()

  const behaviorMaterial = new THREE.ShaderMaterial({
    vertexShader: QUAD_VS,
    fragmentShader: BEHAVIOR_FS,
    uniforms: {
      tInput: { value: null },
      tOrigin: { value: originTexture },
      tAttribs: { value: attribTexture },
      fSize: { value: texSize },
      uMaxCount: { value: particleCount },
      time: { value: 0 },
      HZ: { value: 1 },
      uCurlNoiseScale: { value: 1.0 },
      uCurlTimeScale: { value: 0.5 },
      uCurlNoiseSpeed: { value: 1.0 },
      uMouseStrength: { value: 0.45 },
      uProjMatrix: { value: projMatrix },
      uProjNormalMatrix: { value: normalMatrix },
      uModelMatrix: { value: modelMatrix },
      tFluid: { value: null },
      tFluidMask: { value: null },
    },
    depthTest: false,
    depthWrite: false,
  })

  const copyMaterial = new THREE.ShaderMaterial({
    vertexShader: QUAD_VS,
    fragmentShader: COPY_FS,
    uniforms: { tMap: { value: originTexture } },
    depthTest: false,
    depthWrite: false,
  })

  blit(copyMaterial, positionTargets.read)
  blit(copyMaterial, positionTargets.write)

  // Pre-warm SDF settling
  for (let w = 0; w < 24; w++) {
    behaviorMaterial.uniforms.time.value = w * 0.016
    behaviorMaterial.uniforms.HZ.value = 1.0
    behaviorMaterial.uniforms.tInput.value = positionTargets.read.texture
    behaviorMaterial.uniforms.tFluid.value = velocityTargets.read.texture
    behaviorMaterial.uniforms.tFluidMask.value = fluidTarget.texture
    blit(behaviorMaterial, positionTargets.write)
    swapPair(positionTargets)
  }

  // Graphite-on-paper particle points ---------------------------------------
  const lookup = new Float32Array(particleCount * 3)
  const randomSeed = new Float32Array(particleCount * 4)
  for (let i = 0; i < particleCount; i++) {
    const x = i % texSize
    const y = Math.floor(i / texSize)
    lookup[i * 3 + 0] = (x + 0.5) / texSize
    lookup[i * 3 + 1] = (y + 0.5) / texSize
    lookup[i * 3 + 2] = 0
    randomSeed[i * 4 + 0] = attribData[i * 4 + 0]
    randomSeed[i * 4 + 1] = attribData[i * 4 + 1]
    randomSeed[i * 4 + 2] = attribData[i * 4 + 2]
    randomSeed[i * 4 + 3] = attribData[i * 4 + 3]
  }

  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(lookup, 3))
  particleGeometry.setAttribute('random', new THREE.BufferAttribute(randomSeed, 4))

  const pointsMaterial = new THREE.ShaderMaterial({
    vertexShader: POINTS_VS,
    fragmentShader: POINTS_FS,
    uniforms: {
      tPos: { value: null },
      DPR: { value: dpr },
      time: { value: 0 },
      uAssemble: { value: prefersReducedMotion ? 1.0 : 0.0 },
    },
    transparent: true,
    blending: THREE.NormalBlending,
    depthTest: true,
    depthWrite: false,
  })

  const points = new THREE.Points(particleGeometry, pointsMaterial)
  points.frustumCulled = false

  const groupBasePos = new THREE.Vector3(0.18, 0.14, -1.0)
  const groupBaseRot = new THREE.Euler(
    THREE.MathUtils.degToRad(-28.4),
    THREE.MathUtils.degToRad(390),
    THREE.MathUtils.degToRad(4.92),
  )

  const group = new THREE.Group()
  group.position.copy(groupBasePos)
  group.rotation.copy(groupBaseRot)
  group.scale.set(5, 5, 6)
  group.add(points)
  scene.add(group)

  // Gaze camera & choreography ----------------------------------------------
  const gaze = {
    base: new THREE.Vector3(-1.17, 0, 6),
    moveXY: new THREE.Vector2(-1.2, 2.0),
    target: new THREE.Vector3(-1.17, 0, 6),
    lookAt: new THREE.Vector3(0, 0, 0),
  }

  const smoothFocal = { rotY: 0, rotX: 0, camX: 0, camY: 0 }
  let smoothScroll = 0

  function updateChoreography(elapsedSec: number) {
    const scrollTarget = bridge ? bridge.scrollProgress : 0
    const focal = bridge ? bridge.targetFocal : { rotY: 0, rotX: 0, camX: 0, camY: 0 }

    smoothScroll += (scrollTarget - smoothScroll) * 0.07
    smoothFocal.rotY += (focal.rotY - smoothFocal.rotY) * 0.06
    smoothFocal.rotX += (focal.rotX - smoothFocal.rotX) * 0.06
    smoothFocal.camX += (focal.camX - smoothFocal.camX) * 0.06
    smoothFocal.camY += (focal.camY - smoothFocal.camY) * 0.06

    if (!prefersReducedMotion) {
      const breathX = Math.sin(elapsedSec * 0.42) * 0.14
      const breathY = Math.cos(elapsedSec * 0.56) * 0.12
      const breathZ = Math.sin(elapsedSec * 0.31) * 0.18

      group.position.set(
        groupBasePos.x + breathX,
        groupBasePos.y + breathY,
        groupBasePos.z + breathZ + smoothScroll * 0.55,
      )

      group.rotation.set(
        groupBaseRot.x + Math.sin(elapsedSec * 0.38) * 0.055 + smoothFocal.rotX,
        groupBaseRot.y + Math.cos(elapsedSec * 0.27) * 0.085 + smoothScroll * 0.38 + smoothFocal.rotY,
        groupBaseRot.z + Math.sin(elapsedSec * 0.22) * 0.04,
      )
    }

    const nx = rangeClamp(pointer.x, 0, stage.width, -1, 1)
    const ny = rangeClamp(pointer.y, 0, stage.height, -1, 1)
    gaze.target.set(
      gaze.base.x + nx * gaze.moveXY.x + smoothFocal.camX,
      gaze.base.y + ny * gaze.moveXY.y + smoothFocal.camY,
      gaze.base.z,
    )
    camera.position.lerp(gaze.target, 0.05)
    camera.lookAt(gaze.lookAt)
  }

  // Events ------------------------------------------------------------------
  function handleResize() {
    stage.width = window.innerWidth
    stage.height = window.innerHeight
    renderer.setSize(stage.width, stage.height, false)
    camera.aspect = stage.width / stage.height
    camera.updateProjectionMatrix()

    if (stage.width <= 760) {
      groupBasePos.set(0.0, 1.45, -2.2)
      gaze.base.set(0.0, 0.0, 8.2)
    } else {
      groupBasePos.set(0.18, 0.14, -1.0)
      gaze.base.set(-1.17, 0, 6)
    }

    fluidTarget.dispose()
    fluidTarget = new THREE.WebGLRenderTarget(stage.width, stage.height, {
      depthBuffer: false,
      stencilBuffer: false,
    })
  }

  function handlePointerMove(event: PointerEvent) {
    pointer.x = event.clientX
    pointer.y = event.clientY
  }

  function handleTouchMove(event: TouchEvent) {
    const touch = event.touches[0]
    if (!touch) return
    pointer.x = touch.clientX
    pointer.y = touch.clientY
  }

  function handleTouchStart(event: TouchEvent) {
    const touch = event.touches[0]
    if (!touch) return
    pointer.x = touch.clientX
    pointer.y = touch.clientY
    pointerLast.x = touch.clientX
    pointerLast.y = touch.clientY
  }

  function handleContextLost(event: Event) {
    event.preventDefault()
    stop()
  }

  // Loop --------------------------------------------------------------------
  const inverseCamera = new THREE.Matrix4()
  let lastFrame = performance.now()
  let elapsed = 0
  let frameCount = 0
  let animationId = 0
  let disposed = false
  const settleFrames = prefersReducedMotion ? 120 : Infinity

  function renderFrame(now: number) {
    const delta = Math.min(Math.max((now - lastFrame) / 1000, 0.001), 0.05)
    lastFrame = now
    elapsed += delta
    const hz = delta * 60

    const assembleRaw = prefersReducedMotion ? 1.0 : Math.min(elapsed / 1.4, 1.0)
    const assembleEase = 1.0 - Math.pow(1.0 - assembleRaw, 3.0)
    pointsMaterial.uniforms.uAssemble.value = assembleEase

    updateChoreography(elapsed)
    camera.updateMatrixWorld()
    group.updateMatrixWorld()

    updatePointerFluid()
    stepFluid()

    inverseCamera.copy(camera.matrixWorld).invert()
    projMatrix.multiplyMatrices(camera.projectionMatrix, inverseCamera)
    normalMatrix.copy(camera.matrixWorld)
    modelMatrix.copy(group.matrixWorld)

    const behaviorUniforms = behaviorMaterial.uniforms
    behaviorUniforms.time.value = elapsed
    behaviorUniforms.HZ.value = hz
    behaviorUniforms.tInput.value = positionTargets.read.texture
    behaviorUniforms.tFluid.value = velocityTargets.read.texture
    behaviorUniforms.tFluidMask.value = fluidTarget.texture
    blit(behaviorMaterial, positionTargets.write)
    swapPair(positionTargets)

    pointsMaterial.uniforms.tPos.value = positionTargets.read.texture
    pointsMaterial.uniforms.time.value = elapsed
    renderer.setRenderTarget(null)
    renderer.clear()
    renderer.render(scene, camera)
  }

  function loop(now: number) {
    if (disposed || document.hidden) {
      animationId = 0
      return
    }
    renderFrame(now)
    frameCount += 1
    if (frameCount < settleFrames) animationId = requestAnimationFrame(loop)
  }

  function stop() {
    if (animationId) {
      cancelAnimationFrame(animationId)
      animationId = 0
    }
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      stop()
    } else if (!disposed && !animationId && frameCount < settleFrames) {
      lastFrame = performance.now()
      animationId = requestAnimationFrame(loop)
    }
  }

  window.addEventListener('resize', handleResize)
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('touchmove', handleTouchMove, { passive: true })
  window.addEventListener('touchstart', handleTouchStart, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)
  canvas.addEventListener('webglcontextlost', handleContextLost)
  handleResize()

  animationId = requestAnimationFrame(loop)

  return {
    dispose() {
      if (disposed) return
      disposed = true
      stop()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      canvas.removeEventListener('webglcontextlost', handleContextLost)

      for (const target of [
        velocityTargets.read,
        velocityTargets.write,
        densityTargets.read,
        densityTargets.write,
        divergenceTargets.read,
        divergenceTargets.write,
        curlTargets.read,
        curlTargets.write,
        pressureTargets.read,
        pressureTargets.write,
        positionTargets.read,
        positionTargets.write,
        fluidTarget,
      ]) {
        target.dispose()
      }

      particleGeometry.dispose()
      pointsMaterial.dispose()
      behaviorMaterial.dispose()
      copyMaterial.dispose()
      for (const material of [
        curlMaterial,
        vorticityMaterial,
        divergenceMaterial,
        clearMaterial,
        pressureMaterial,
        gradientMaterial,
        advectionMaterial,
        displayMaterial,
        splatMaterial,
      ]) {
        material.dispose()
      }
      originTexture.dispose()
      attribTexture.dispose()
      quadGeometry.dispose()
      if (Array.isArray(quadMesh.material)) {
        quadMesh.material.forEach((material) => material.dispose())
      } else {
        quadMesh.material.dispose()
      }
      renderer.dispose()
    },
  }
}
