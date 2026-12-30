'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import {
  FILTER_ALL,
  STACK_GROUPS,
  STAGES,
  STUDY_FILTERS,
  filterStages,
  type PortfolioStage,
} from '@/lib/axon/studies'

import { AnimeCoderScene } from './anime-coder-scene'
import { BrandMark } from './brand-mark'
import { PortfolioSections } from './portfolio-sections'
import { StagePanelArt } from './storyboard-art'

const DEFAULT_CUT = 'SEQ-01_SC-03_CUT-12'

const SECTION_NAV = [
  { id: 'top', label: 'Stage' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
] as const

type SectionId = (typeof SECTION_NAV)[number]['id']

type StackFilter = 'all' | 'lang' | 'data' | 'ai'

export function AxonExperience() {
  const stageContentRef = useRef<HTMLElement>(null)
  const planeBgRef = useRef<HTMLDivElement>(null)
  const planeMidRef = useRef<HTMLDivElement>(null)
  const planeCoderRef = useRef<HTMLDivElement>(null)
  const planeFgRef = useRef<HTMLDivElement>(null)
  const pointerArrowRef = useRef<SVGSVGElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  const [isReady, setIsReady] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId>('top')
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [activeTag, setActiveTag] = useState(FILTER_ALL)
  const [displayedStages, setDisplayedStages] = useState<PortfolioStage[]>(STAGES)
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set())
  const [isExiting, setIsExiting] = useState(false)
  const [isFiltering, setIsFiltering] = useState(false)

  const [cutStamp, setCutStamp] = useState(DEFAULT_CUT)
  const [stampSwapping, setStampSwapping] = useState(false)

  const [activeStack, setActiveStack] = useState<StackFilter>('all')
  const [stackSwitching, setStackSwitching] = useState(false)

  const [modalStage, setModalStage] = useState<PortfolioStage | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const cutTimerRef = useRef<number | null>(null)
  const staggerTimersRef = useRef<number[]>([])

  const clearStaggers = useCallback(() => {
    staggerTimersRef.current.forEach((id) => window.clearTimeout(id))
    staggerTimersRef.current = []
  }, [])

  const revealStages = useCallback(
    (items: PortfolioStage[], baseDelayMs: number, intervalMs: number) => {
      clearStaggers()
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        setVisibleCards(new Set(items.map((s) => s.id)))
        return
      }
      setVisibleCards(new Set())
      items.forEach((item, idx) => {
        const timer = window.setTimeout(() => {
          setVisibleCards((prev) => {
            const next = new Set(prev)
            next.add(item.id)
            return next
          })
        }, baseDelayMs + idx * intervalMs)
        staggerTimersRef.current.push(timer)
      })
    },
    [clearStaggers],
  )

  // Intro fade-in choreography
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setIsReady(true))
    revealStages(STAGES, 200, 80)
    return () => {
      window.cancelAnimationFrame(raf)
      clearStaggers()
    }
  }, [revealStages, clearStaggers])

  // Zero-lag 3D CSS camera drift + parallax (pauses on document.hidden)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const amp = prefersReduced ? 0.45 : 1.0
    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0
    let rafId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0
        return
      }
      const t = (now - startTime) / 1000
      const idleX = (Math.sin(t * 0.62) * 0.34 + Math.cos(t * 0.31) * 0.14) * amp
      const idleY = Math.cos(t * 0.48) * 0.26 * amp

      curX += (targetX * amp + idleX - curX) * 0.065
      curY += (targetY * amp + idleY - curY) * 0.065

      if (planeBgRef.current) {
        planeBgRef.current.style.transform = `translate3d(${(-curX * 16).toFixed(2)}px, ${(-curY * 10).toFixed(2)}px, -36px) rotateY(${(curX * 2.4).toFixed(2)}deg) rotateX(${(-curY * 1.8).toFixed(2)}deg) scale(1.04)`
      }
      if (planeMidRef.current) {
        planeMidRef.current.style.transform = `translate3d(${(-curX * 6).toFixed(2)}px, ${(-curY * 4).toFixed(2)}px, 12px) rotateY(${(curX * 3.4).toFixed(2)}deg) rotateX(${(-curY * 2.2).toFixed(2)}deg)`
      }
      if (planeCoderRef.current) {
        planeCoderRef.current.style.transform = `translate3d(${(-curX * 10).toFixed(2)}px, ${(-curY * 5).toFixed(2)}px, 18px) rotateY(${(curX * 2.0).toFixed(2)}deg)`
      }
      if (planeFgRef.current) {
        planeFgRef.current.style.transform = `translate3d(${(-curX * 24).toFixed(2)}px, ${(-curY * 14).toFixed(2)}px, 28px) rotateY(${(curX * 2.0).toFixed(2)}deg)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (!rafId && !document.hidden) rafId = window.requestAnimationFrame(tick)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth <= 760) {
        targetX = 0
        targetY = 0
        return
      }
      targetX = (e.clientX / window.innerWidth - 0.5) * 2
      targetY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      } else {
        start()
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    start()

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const swapCutStamp = useCallback((nextCut: string) => {
    setCutStamp((prev) => {
      if (prev === nextCut) return prev
      if (cutTimerRef.current) window.clearTimeout(cutTimerRef.current)
      setStampSwapping(true)
      cutTimerRef.current = window.setTimeout(() => {
        setCutStamp(nextCut)
        setStampSwapping(false)
      }, 150)
      return prev
    })
  }, [])

  const handleSelectTag = (tag: string) => {
    if (tag === activeTag || isFiltering) return
    setActiveTag(tag)
    const nextStages = filterStages(tag)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplayedStages(nextStages)
      setVisibleCards(new Set(nextStages.map((s) => s.id)))
      return
    }

    setIsFiltering(true)
    setIsExiting(true)
    window.setTimeout(() => {
      setIsExiting(false)
      setDisplayedStages(nextStages)
      revealStages(nextStages, 20, 75)
      setIsFiltering(false)
    }, 220)
  }

  const handleStackTab = (tab: StackFilter) => {
    if (tab === activeStack) return
    setStackSwitching(true)
    window.setTimeout(() => {
      setActiveStack(tab)
      setStackSwitching(false)
    }, 150)
  }

  const handleOpenModal = (stage: PortfolioStage) => {
    setModalStage(stage)
    setModalOpen(true)
    swapCutStamp(stage.cutCode)
    window.setTimeout(() => closeBtnRef.current?.focus({ preventScroll: true }), 40)
  }

  const handleCloseModal = useCallback(() => {
    setModalOpen(false)
    swapCutStamp(DEFAULT_CUT)
    window.setTimeout(() => setModalStage(null), 300)
  }, [swapCutStamp])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpen) handleCloseModal()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalOpen, handleCloseModal])

  const scrollToSection = useCallback((sectionId: string) => {
    const container = stageContentRef.current
    if (!container) return
    if (sectionId === 'top') {
      container.scrollTo({ top: 0, behavior: 'smooth' })
      setActiveSection('top')
      return
    }
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      if (
        sectionId === 'portfolio' ||
        sectionId === 'services' ||
        sectionId === 'pricing' ||
        sectionId === 'contact'
      ) {
        setActiveSection(sectionId)
      }
    }
  }, [])

  // Track scroll inside .stage-content for active nav pill and fading hero-only callouts
  useEffect(() => {
    const container = stageContentRef.current
    if (!container) return

    const onScroll = () => {
      const top = container.scrollTop
      setScrolledPastHero(top > 90)

      const containerRect = container.getBoundingClientRect()
      const ids: SectionId[] = ['contact', 'pricing', 'services', 'portfolio', 'top']
      let current: SectionId = 'top'

      for (const id of ids) {
        if (id === 'top') {
          current = 'top'
          break
        }
        const el = document.getElementById(id)
        if (!el) continue
        const offsetFromTop = el.getBoundingClientRect().top - containerRect.top
        if (offsetFromTop <= containerRect.height * 0.35) {
          current = id
          break
        }
      }
      setActiveSection(current)
    }

    container.addEventListener('scroll', onScroll, { passive: true })
    return () => container.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={isReady ? 'is-ready' : undefined}>
      {/* Lightweight static SVG paper-grain texture */}
      <div className="paper-grain" aria-hidden="true" />

      {/* 1990s Anime Rough Layout / Genga Sheet Container */}
      <div className="genga-sheet">
        {/* Top Cream Paper Margin */}
        <header className="sheet-top-margin">
          <nav className="margin-nav" aria-label="Portfolio sections">
            {SECTION_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`margin-nav-btn${activeSection === item.id ? ' is-active' : ''}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <span className={`margin-stamp${stampSwapping ? ' is-swapping' : ''}`} aria-live="polite">
            {cutStamp}
          </span>
        </header>

        {/* Main Inked Layout Frame */}
        <div className="layout-stage">
          {/* LAYER 0 (Far BG): Window + Monochrome Pencil Cityscape + Elevated Train */}
          <div ref={planeBgRef} className="parallax-plane plane-bg" aria-hidden="true">
            <svg className="bg-anime-svg" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice">
              <defs>
                <clipPath id="windowClip">
                  <rect x="252" y="50" width="926" height="513" />
                </clipPath>
                <pattern
                  id="pencilHatch"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(35)"
                >
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#44403a" strokeOpacity="0.16" strokeWidth="1" />
                </pattern>
                <pattern id="windowGrid" width="14" height="16" patternUnits="userSpaceOnUse">
                  <rect
                    x="2"
                    y="2"
                    width="8"
                    height="10"
                    fill="none"
                    stroke="#44403a"
                    strokeOpacity="0.22"
                    strokeWidth="0.9"
                  />
                </pattern>
              </defs>

              <rect x="0" y="0" width="235" height="820" fill="url(#pencilHatch)" />
              <rect x="1195" y="0" width="245" height="820" fill="url(#pencilHatch)" />

              {/* Large Studio Window Frame */}
              <rect x="235" y="34" width="960" height="545" fill="#f3efe5" stroke="#1a1917" strokeWidth="3" />
              <rect x="252" y="50" width="926" height="513" fill="#f6f3ea" stroke="#44403a" strokeWidth="1.6" />

              {/* Clouds drifting across window sky */}
              <g clipPath="url(#windowClip)">
                <g className="anime-clouds">
                  <path
                    d="M310 155 Q340 120 385 135 Q418 110 458 140 Q482 142 485 160 L300 160 Z"
                    fill="#eae4d5"
                    stroke="#706a60"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <path
                    d="M895 145 Q930 112 975 128 Q1010 106 1052 135 Q1074 138 1080 152 L886 152 Z"
                    fill="#eae4d5"
                    stroke="#706a60"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </g>
              </g>

              {/* Monochrome Pencil Cityscape */}
              <g stroke="#44403a" strokeWidth="1.35" strokeOpacity="0.62">
                <rect x="280" y="210" width="76" height="340" fill="#e9e3d4" />
                <rect x="286" y="220" width="64" height="290" fill="url(#windowGrid)" stroke="none" />
                <line x1="318" y1="162" x2="318" y2="210" />

                <rect x="372" y="160" width="96" height="390" fill="#ede7d9" />
                <rect x="380" y="175" width="80" height="335" fill="url(#windowGrid)" stroke="none" />
                <rect x="394" y="140" width="52" height="20" fill="#e3dccb" />

                <rect x="520" y="112" width="126" height="440" fill="#e5dfd0" />
                <rect x="530" y="128" width="106" height="370" fill="url(#windowGrid)" stroke="none" />
                <rect x="554" y="88" width="58" height="24" fill="#ddd6c4" />
                <line x1="583" y1="58" x2="583" y2="88" />

                <rect x="666" y="205" width="84" height="345" fill="#eee9dc" />
                <rect x="674" y="218" width="68" height="295" fill="url(#windowGrid)" stroke="none" />

                <rect x="768" y="102" width="118" height="448" fill="#e7e1d2" />
                <rect x="778" y="118" width="98" height="385" fill="url(#windowGrid)" stroke="none" />
                <polygon points="790,102 827,74 864,102" fill="#dfd8c7" />
                <line x1="827" y1="52" x2="827" y2="74" />

                <rect x="912" y="180" width="92" height="370" fill="#ebe6d8" />
                <rect x="920" y="192" width="76" height="315" fill="url(#windowGrid)" stroke="none" />
                <rect x="1024" y="126" width="120" height="424" fill="#e4decf" />
                <rect x="1034" y="142" width="100" height="360" fill="url(#windowGrid)" stroke="none" />
              </g>

              {/* Palm silhouettes */}
              <g fill="none" stroke="#44403a" strokeOpacity="0.52" strokeWidth="1.4">
                <path d="M356 445 Q350 405 344 378" />
                <path d="M344 378 Q322 365 304 376 M344 378 Q328 352 315 352 M344 378 Q364 358 378 368 M344 378 Q366 376 378 392" />
                <path d="M1076 335 Q1068 292 1062 260" />
                <path d="M1062 260 Q1038 248 1020 262 M1062 260 Q1048 232 1034 234 M1062 260 Q1084 242 1102 254" />
              </g>

              {/* Elevated Train + Viaduct */}
              <g stroke="#1a1917" strokeOpacity="0.65">
                <rect x="252" y="470" width="926" height="14" fill="#dfd9c9" strokeWidth="1.4" />
                <rect x="252" y="484" width="926" height="9" fill="#d4cdbc" strokeWidth="1.1" />
                <rect x="330" y="493" width="24" height="72" fill="#e2dccb" strokeWidth="1.2" />
                <rect x="615" y="493" width="24" height="72" fill="#e2dccb" strokeWidth="1.2" />
                <rect x="900" y="493" width="24" height="72" fill="#e2dccb" strokeWidth="1.2" />
                <g clipPath="url(#windowClip)">
                  <g className="anime-train">
                    <g fill="#f5f1e6" strokeWidth="1.4">
                      <rect x="442" y="434" width="124" height="35" rx="4" />
                      <rect x="572" y="434" width="124" height="35" rx="3" />
                      <rect x="702" y="434" width="124" height="35" rx="4" />
                    </g>
                    <g fill="#706a60" fillOpacity="0.35" stroke="none">
                      <rect x="454" y="441" width="18" height="12" />
                      <rect x="478" y="441" width="18" height="12" />
                      <rect x="502" y="441" width="18" height="12" />
                      <rect x="526" y="441" width="24" height="12" />
                      <rect x="584" y="441" width="18" height="12" />
                      <rect x="608" y="441" width="18" height="12" />
                      <rect x="632" y="441" width="18" height="12" />
                      <rect x="656" y="441" width="24" height="12" />
                      <rect x="714" y="441" width="18" height="12" />
                      <rect x="738" y="441" width="18" height="12" />
                      <rect x="762" y="441" width="18" height="12" />
                      <rect x="786" y="441" width="26" height="12" />
                    </g>
                    <line x1="444" y1="458" x2="824" y2="458" stroke="#c92a2a" strokeOpacity="0.55" strokeWidth="2" />
                  </g>
                </g>
              </g>

              <line x1="715" y1="50" x2="715" y2="563" stroke="#44403a" strokeOpacity="0.35" strokeWidth="2" />

              {/* Studio Desk Horizon & Subtle Props */}
              <polygon points="0,580 1440,580 1440,820 0,820" fill="#e6e0d1" fillOpacity="0.88" />
              <line x1="0" y1="580" x2="1440" y2="580" stroke="#1a1917" strokeOpacity="0.55" strokeWidth="1.8" />
              <line x1="170" y1="580" x2="70" y2="820" stroke="#44403a" strokeOpacity="0.28" strokeWidth="1.2" />
              <line x1="1270" y1="580" x2="1370" y2="820" stroke="#44403a" strokeOpacity="0.28" strokeWidth="1.2" />

              <g fill="none" stroke="#1a1917" strokeOpacity="0.36" strokeWidth="1.5">
                <rect x="44" y="642" width="44" height="54" rx="4" fill="#efeae0" />
                <path d="M88 652 C102 652 102 682 88 682" />
                <rect x="1282" y="458" width="132" height="122" fill="#e4decf" />
                <line x1="1312" y1="458" x2="1312" y2="580" />
                <line x1="1344" y1="458" x2="1344" y2="580" />
                <line x1="1378" y1="458" x2="1378" y2="580" />
              </g>
            </svg>
          </div>

          {/* Inner Red Camera-Safe Rectangle + Bold 'A' Layer Mark */}
          <div className="camera-safe-guide" aria-hidden="true">
            <span className="guide-tick tl" />
            <span className="guide-tick tr" />
            <span className="guide-tick bl" />
            <span className="guide-tick br" />
          </div>
          <span className="layer-mark-a" aria-hidden="true">
            A
          </span>

          {/* LAYER 2 (Foreground): BG Pan Arrows, CAMERA B Callouts & Sketch Arrow */}
          <div
            ref={planeFgRef}
            className={`parallax-plane plane-fg${scrolledPastHero ? ' is-scrolled' : ''}`}
            aria-hidden="true"
          >
            <div className="callout-bg">
              <svg width="68" height="36" viewBox="0 0 68 36" fill="none">
                <line x1="6" y1="18" x2="62" y2="10" stroke="#1a1917" strokeWidth="1.2" />
                <line x1="12" y1="6" x2="54" y2="30" stroke="#1a1917" strokeWidth="1.2" />
                <polyline points="12,13 6,18 13,22" stroke="#1a1917" strokeWidth="1.2" />
                <polyline points="48,31 54,30 51,24" stroke="#1a1917" strokeWidth="1.2" />
                <polyline points="18,5 12,6 14,12" stroke="#1a1917" strokeWidth="1.2" />
              </svg>
              <span>BG</span>
            </div>

            <div className="callout-cam-left">
              <span>
                CAMERA
                <br />B
              </span>
              <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
                <path
                  d="M2 7 L14 7 L14 2 L24 10 L14 18 L14 13 L2 13 Z"
                  fill="#f0ece1"
                  stroke="#1a1917"
                  strokeWidth="1.3"
                />
              </svg>
            </div>

            <div className="callout-cam-right">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 14 L8 3 M4 7 L8 2 L12 7" stroke="#1a1917" strokeWidth="1.3" />
              </svg>
              <span>CAMERA</span>
              <span>B</span>
            </div>

            <svg ref={pointerArrowRef} className="sketch-pointer" viewBox="0 0 56 28" fill="none">
              <path
                d="M52 18 Q30 6 8 14"
                stroke="#1a1917"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <polyline
                points="14,9 7,14 15,18"
                stroke="#1a1917"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* LAYER 1 (Midground): Interactive Brand/Filter Strip, 3 Stage Cards & Desk Sheets */}
          <main ref={stageContentRef} className="stage-content">
            <div id="top" className="hero-stage-fold">
              <div className="hud-top-row">
                <a
                  href="#top"
                  className="brand-pill"
                  aria-label="Gunsatsu Studio — Lizandro V. Mamusog"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('top')
                  }}
                >
                <img
                  src="/logo-lockup.png"
                  alt="Gunsatsu Studio logo"
                  className="brand-lockup"
                />
                <div className="brand-meta">
                  <span className="brand-title">LIZANDRO V. MAMUSOG</span>
                  <span className="brand-sub">WEB &middot; AI FILM &middot; AI VISUALS &middot; MOBILE</span>
                </div>
              </a>

              <nav className="filter-strip" aria-label="Filter stage panels">
                {STUDY_FILTERS.map((tag) => {
                  const active = tag === activeTag
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={active}
                      className={`filter-tag${active ? ' is-active' : ''}`}
                      onClick={() => handleSelectTag(tag)}
                    >
                      {tag}
                    </button>
                  )
                })}
              </nav>
            </div>

            {/* 3 Floating Framed Anime Storyboard Stage Cards */}
            <div ref={planeMidRef} className="cards-stage-wrap">
              <section className="stage-cards" aria-label="Featured stages">
                {displayedStages.map((stage, idx) => {
                  const visible = visibleCards.has(stage.id) && !isExiting
                  const cardClass = [
                    'stage-card',
                    visible ? 'is-visible' : '',
                    isExiting ? 'is-exiting' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')

                  return (
                    <article
                      key={stage.id}
                      className={cardClass}
                      data-slot={idx}
                      data-featured={String(stage.featured)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect ${stage.stageLabel} — ${stage.price}`}
                      onClick={() => handleOpenModal(stage)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          handleOpenModal(stage)
                        }
                      }}
                      onPointerEnter={() => {
                        swapCutStamp(stage.cutCode)
                        if (pointerArrowRef.current) {
                          const shifts = ['-240px', '-80px', '0px']
                          pointerArrowRef.current.style.transform = `translate3d(${shifts[idx] || '0px'}, 0, 0)`
                        }
                      }}
                      onPointerMove={(e) => {
                        if (window.innerWidth <= 760) return
                        const rect = e.currentTarget.getBoundingClientRect()
                        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
                        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
                        const scale = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.55 : 1.0
                        e.currentTarget.style.transform = `perspective(950px) translate3d(0, -12px, 24px) rotateX(${(-ny * 7.5 * scale).toFixed(2)}deg) rotateY(${(nx * 9.5 * scale).toFixed(2)}deg)`
                      }}
                      onPointerLeave={(e) => {
                        e.currentTarget.style.transform = ''
                        if (!modalOpen) swapCutStamp(DEFAULT_CUT)
                      }}
                    >
                      <div className="card-kicker-row">
                        <span className="card-stage-label">{stage.stageLabel}</span>
                        <span className="card-price-badge">{stage.price}</span>
                      </div>
                      <h3 className="card-headline">{stage.headline}</h3>
                      <div className="card-art-frame">
                        <StagePanelArt kind={stage.artKind} />
                        <span className="card-cut-tag">{stage.cutCode.split('_').pop()}</span>
                      </div>
                      <div className="card-foot-row">
                        <div className="card-tags">
                          {stage.tags.map((tag) => (
                            <span key={tag} className="card-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="card-inspect">OPEN -&gt;</span>
                      </div>
                    </article>
                  )
                })}
              </section>
            </div>

            {/* Animated 1990s Anime Coding Character & Dual-Screen Workstation */}
            <div ref={planeCoderRef} className="coder-hero-wrap">
              <AnimeCoderScene />
            </div>

            {/* Lower Desk Drafting Sheets */}
            <section className="desk-sheets" aria-label="About Lizandro V. Mamusog and Tech Stack">
              <div className="drafting-note">
                <div className="note-header">
                  <span className="note-title">[what i do &amp; projects]</span>
                  <span className="note-disciplines">
                    WEB &middot; AI FILM &middot; AI VISUALS &middot; MOBILE
                  </span>
                </div>
                <p className="note-tagline">
                  I create immersive and engaging interactive experiences for the web.
                </p>
                <p className="note-desc">
                  Custom websites and web applications, plus automated review links and QR codes
                  that help local shops capture more customer feedback.
                </p>
                <div className="connect-row">
                  <a className="connect-btn" href="mailto:mamusoglizandro@gmail.com">
                    <span>Mail</span>
                    <span className="arrow" aria-hidden="true">
                      -&gt;
                    </span>
                    <span>mamusoglizandro@gmail.com</span>
                  </a>
                  <a className="connect-btn" href="tel:+639954218718">
                    <span>Call</span>
                    <span className="arrow" aria-hidden="true">
                      -&gt;
                    </span>
                    <span>09954218718</span>
                  </a>
                </div>
              </div>

              <div className="drafting-note">
                <div className="note-header">
                  <span className="note-title">[history / stack]</span>
                  <div className="stack-tabs" role="tablist" aria-label="Filter stack groups">
                    {(
                      [
                        ['all', 'ALL'],
                        ['lang', 'LANG'],
                        ['data', 'DATA'],
                        ['ai', 'AI'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={activeStack === key}
                        className={`stack-tab${activeStack === key ? ' is-active' : ''}`}
                        onClick={() => handleStackTab(key)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`stack-grid${stackSwitching ? ' is-switching' : ''}`}>
                  {STACK_GROUPS.filter(
                    (grp) => activeStack === 'all' || grp.id === activeStack,
                  ).map((grp) => (
                    <div key={grp.id} className="stack-group">
                      <span className="stack-cat">{grp.shortLabel}</span>
                      {grp.items.map((item) => (
                        <span key={item} className="stack-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </section>
            </div>

            {/* Portfolio, Services, Pricing & Project Guide, and Contact Sections */}
            <PortfolioSections
              onScrollToSection={scrollToSection}
              onCutHover={swapCutStamp}
              onCutLeave={() => {
                if (!modalOpen) swapCutStamp(DEFAULT_CUT)
              }}
            />
          </main>
        </div>

        {/* Fixed Bottom Production Slate Bar */}
        <footer className="slate-bar" aria-label="Production slate">
          <div className="slate-left">
            <BrandMark className="slate-logo-icon" />
            <div className="slate-brand-stack">
              <span className="slate-brand">GUNSETSU</span>
              <span className="slate-name">LIZANDRO V. MAMUSOG</span>
            </div>
          </div>
          <div className="slate-right">
            <a href="tel:+639954218718">09954218718</a>
            <span aria-hidden="true">&middot;</span>
            <span>OPEN FOR WORK</span>
            <span aria-hidden="true">&middot;</span>
            <span>2026</span>
            <BrandMark className="slate-crest" />
          </div>
        </footer>

        {/* Authentic Animation-Cel Registration Peg Holes */}
        <div className="peg-holes" aria-hidden="true">
          <span className="peg-slot" />
          <span className="peg-circle" />
          <span className="peg-slot" />
        </div>
      </div>

      {/* Storyboard Detail Modal */}
      <div
        className={`modal-backdrop${modalOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-hidden={!modalOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) handleCloseModal()
        }}
      >
        {modalStage && (
          <div className="modal-sheet">
            <div className="modal-head">
              <div>
                <div className="modal-kicker">
                  {modalStage.cutCode} &middot; {modalStage.price} &middot; GUNSETSU
                </div>
                <h2 id="modal-title" className="modal-title">
                  {modalStage.stageLabel}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={handleCloseModal}
              >
                [&times; CLOSE]
              </button>
            </div>

            <div className="modal-art">
              <StagePanelArt kind={modalStage.artKind} />
            </div>

            <div className="modal-body">
              <div>
                <div className="modal-label">[deliverables &amp; scope]</div>
                <p className="modal-text">{modalStage.desc}</p>
                <ul className="modal-list">
                  {modalStage.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="modal-label">[package &amp; stack]</div>
                <div className="card-tags" style={{ marginBottom: 12 }}>
                  {[modalStage.price, ...modalStage.tags, ...modalStage.stack].map((chip) => (
                    <span key={chip} className="stack-chip">
                      {chip}
                    </span>
                  ))}
                </div>
                <div className="modal-label">[production note]</div>
                <p className="modal-text">{modalStage.note}</p>
              </div>
            </div>

            <div className="modal-foot">
              <span className="modal-brand-badge">
                <img src="/logo-lockup.png" alt="Gunsatsu Studio" className="modal-brand-logo" />
                <span className="note-disciplines">
                  {modalStage.cutCode} &middot; LIZANDRO V. MAMUSOG
                </span>
              </span>
              <div className="modal-actions">
                <a className="modal-cta secondary" href="tel:+639954218718">
                  Call 09954218718
                </a>
                <a
                  className="modal-cta"
                  href={`mailto:mamusoglizandro@gmail.com?subject=${encodeURIComponent(`Inquiry — ${modalStage.stageLabel} (${modalStage.price})`)}`}
                >
                  Inquire via Email -&gt;
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
