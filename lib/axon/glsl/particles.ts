import { GLSL_CURL, GLSL_SCREENPROJ, GLSL_SDFS } from './chunks'

export const COPY_FS = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tMap;
  void main() { gl_FragColor = texture2D(tMap, vUv); }
`

export const BEHAVIOR_FS = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D tInput;
  uniform sampler2D tOrigin;
  uniform sampler2D tAttribs;
  uniform float fSize;
  uniform float uMaxCount;
  uniform float time;
  uniform float HZ;
  uniform float uCurlNoiseScale;
  uniform float uCurlTimeScale;
  uniform float uCurlNoiseSpeed;
  uniform float uMouseStrength;
  uniform mat4 uProjMatrix;
  uniform mat4 uProjNormalMatrix;
  uniform mat4 uModelMatrix;
  uniform sampler2D tFluid;
  uniform sampler2D tFluidMask;
  ${GLSL_CURL}
  ${GLSL_SDFS}
  ${GLSL_SCREENPROJ}
  void main() {
    vec2 uv = gl_FragCoord.xy / fSize;
    vec3 origin = texture2D(tOrigin, uv).xyz;
    vec4 inputData = texture2D(tInput, uv);
    vec3 pos = inputData.xyz;
    float data = inputData.w;

    float idx = (gl_FragCoord.x - 0.5) + (gl_FragCoord.y - 0.5) * fSize;
    if (idx >= uMaxCount) {
      gl_FragColor = vec4(9999.0);
      return;
    }

    if (length(pos) > 0.72) { pos *= 0.5; }
    vec3 curl = curlNoise(pos * uCurlNoiseScale * 0.1 + (time * uCurlTimeScale * 0.1));
    pos += curl * uCurlNoiseSpeed * 0.00022 * HZ;
    vec3 gradient = logo_norm(pos);
    float sdf = logo_sdf(pos);
    vec3 dir = cross(normalize(pos + vec3(1e-5)), normalize(gradient + vec3(1e-5)));
    pos += dir * 0.00052 * HZ;
    pos += -gradient * sdf * 0.5;
    pos += (origin - pos) * 0.00022 * HZ;

    vec3 mpos = vec3(uModelMatrix * vec4(pos, 1.0));
    vec2 screenUV = getProjection(mpos, uProjMatrix);
    vec3 flow = vec3(texture2D(tFluid, screenUV).xy, 0.0);
    applyNormal(flow, uProjNormalMatrix);
    pos += flow * 0.00011 * HZ * uMouseStrength * texture2D(tFluidMask, screenUV).r;

    gl_FragColor = vec4(pos, data);
  }
`

export const POINTS_VS = /* glsl */ `
  attribute vec4 random;
  uniform sampler2D tPos;
  uniform float DPR;
  uniform float uAssemble;
  varying vec4 vRandom;
  varying float vScale;
  varying float vDepth;
  void main() {
    vec3 simPos = texture2D(tPos, position.xy).xyz;
    simPos *= mix(1.0, 1.48, pow(random.y, 145.0));

    vec3 scatterDir = normalize(vec3(
      random.x * 2.0 - 1.0,
      random.y * 2.0 - 1.0,
      random.z * 2.0 - 1.0
    ) + vec3(1e-4));
    vec3 cloudPos = simPos * 1.4 + scatterDir * (1.35 + random.w * 2.25);
    vec3 pos = mix(cloudPos, simPos, uAssemble);

    vec3 worldPos = vec3(modelMatrix * vec4(pos, 1.0));
    float dist = length(worldPos - cameraPosition);
    vDepth = clamp((dist - 3.6) / 6.4, 0.0, 1.0);
    vRandom = random;

    vScale = smoothstep(2.8, 14.5, dist);
    vScale *= mix(0.48, 1.0, random.z);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float pointSize = 0.038 * DPR * 2.0 * vScale * (1000.0 / max(length(mvPosition.xyz), 0.1));
    gl_PointSize = clamp(pointSize, 1.0, 14.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`

export const POINTS_FS = /* glsl */ `
  uniform float time;
  uniform float uAssemble;
  varying vec4 vRandom;
  varying float vScale;
  varying float vDepth;
  void main() {
    vec2 uv = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y);
    float radial = length(uv - 0.5);
    if (radial > 0.5 || vScale < 0.08) discard;

    vec3 charcoal = vec3(mix(0.06, 0.25, vRandom.x));
    float redMark = pow(vRandom.z, 120.0);
    vec3 color = mix(charcoal, vec3(0.85, 0.15, 0.15), redMark);
    color = mix(color, color * 1.28 + vec3(0.06), vDepth * 0.45);

    float softDisc = smoothstep(0.5, 0.1, radial);
    float pulse = 0.88 + 0.12 * sin(time * 2.4 + vRandom.y * 18.0);
    float baseAlpha = mix(0.18, 0.52, vScale) * (1.0 - vDepth * 0.35);
    float alpha = softDisc * mix(baseAlpha, 0.92, redMark) * pulse * mix(0.35, 1.0, uAssemble);

    gl_FragColor = vec4(color, alpha);
  }
`
