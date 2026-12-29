import type { StageArtKind } from '@/lib/axon/studies'

export function StagePanelArt({ kind }: { kind: StageArtKind }) {
  if (kind === 'stage-qr') {
    return (
      <svg viewBox="0 0 360 205" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="360" height="205" fill="#eee9dc" />
        <g stroke="#44403a" strokeOpacity="0.16" strokeWidth="0.8">
          <line x1="0" y1="52" x2="360" y2="52" />
          <line x1="0" y1="104" x2="360" y2="104" />
          <line x1="0" y1="156" x2="360" y2="156" />
          <line x1="90" y1="0" x2="90" y2="205" />
          <line x1="180" y1="0" x2="180" y2="205" />
          <line x1="270" y1="0" x2="270" y2="205" />
        </g>
        <rect x="24" y="138" width="312" height="67" fill="#dfd9c9" stroke="#1a1917" strokeWidth="1.4" />
        <polygon points="50,42 152,42 162,158 40,158" fill="#f7f4eb" stroke="#1a1917" strokeWidth="1.6" />
        <rect x="64" y="56" width="74" height="74" fill="#ffffff" stroke="#1a1917" strokeWidth="1.4" />
        <rect x="72" y="64" width="18" height="18" fill="none" stroke="#1a1917" strokeWidth="2" />
        <rect x="77" y="69" width="8" height="8" fill="#1a1917" />
        <rect x="112" y="64" width="18" height="18" fill="none" stroke="#1a1917" strokeWidth="2" />
        <rect x="117" y="69" width="8" height="8" fill="#1a1917" />
        <rect x="72" y="104" width="18" height="18" fill="none" stroke="#1a1917" strokeWidth="2" />
        <rect x="77" y="109" width="8" height="8" fill="#1a1917" />
        <path
          d="M96 66h10v10H96zM96 86h16v10H96zM112 104h16v14h-16zM96 106h10v12H96z"
          fill="#1a1917"
        />
        <line x1="60" y1="94" x2="142" y2="94" stroke="#c92a2a" strokeWidth="1.6" strokeDasharray="4 2" />
        <path d="M170 96 L204 96" stroke="#c92a2a" strokeWidth="1.8" strokeDasharray="5 3" />
        <polygon points="204,91 214,96 204,101" fill="#c92a2a" />
        <rect x="224" y="28" width="98" height="148" rx="10" fill="#f7f4eb" stroke="#1a1917" strokeWidth="1.8" />
        <rect x="234" y="44" width="78" height="114" fill="#ffffff" stroke="#44403a" strokeWidth="1.1" />
        <text
          x="273"
          y="62"
          textAnchor="middle"
          fontFamily="Arial Narrow, sans-serif"
          fontSize="9"
          fontWeight="700"
          fill="#1a1917"
        >
          LOCAL SHOP REVIEW
        </text>
        <g fill="#c92a2a" transform="translate(240,74)">
          {[0, 14, 28, 42, 56].map((x) => (
            <polygon
              key={x}
              points={`${x + 6},0 ${x + 7.6},4 ${x + 12},4.4 ${x + 8.6},7.2 ${x + 9.6},11.4 ${x + 6},9 ${x + 2.4},11.4 ${x + 3.4},7.2 ${x},4.4 ${x + 4.4},4`}
            />
          ))}
        </g>
        <line x1="244" y1="102" x2="302" y2="102" stroke="#44403a" strokeWidth="1.2" />
        <line x1="244" y1="112" x2="290" y2="112" stroke="#706a60" strokeWidth="1.1" />
        <rect x="244" y="126" width="58" height="18" fill="#1a1917" />
        <text x="273" y="138" textAnchor="middle" fontFamily="SF Mono, monospace" fontSize="8" fill="#f2eee3">
          POST NOW
        </text>
      </svg>
    )
  }

  if (kind === 'stage-site') {
    return (
      <svg viewBox="0 0 360 205" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="360" height="205" fill="#eee9dc" />
        <g stroke="#44403a" strokeOpacity="0.45" strokeWidth="1.2" fill="none">
          <polyline points="30,130 92,130 124,108" />
          <polyline points="42,162 110,162 140,140" />
          <polyline points="330,126 268,126 236,108" />
          <polyline points="318,164 252,164 222,140" />
          <polyline points="68,62 116,62 138,80" />
          <polyline points="294,62 246,62 224,80" />
        </g>
        <polygon points="180,26 258,64 180,102 102,64" fill="#f8f5ec" stroke="#1a1917" strokeWidth="1.7" />
        <polygon points="102,64 180,102 180,180 102,142" fill="#e8e2d3" stroke="#1a1917" strokeWidth="1.7" />
        <polygon points="258,64 180,102 180,180 258,142" fill="#dcd5c4" stroke="#1a1917" strokeWidth="1.7" />
        <polygon
          points="180,40 232,65 180,90 128,65"
          fill="none"
          stroke="#c92a2a"
          strokeWidth="1.2"
          strokeDasharray="4 2"
        />
        <line x1="116" y1="90" x2="164" y2="114" stroke="#1a1917" strokeWidth="1.6" />
        <line x1="116" y1="106" x2="156" y2="126" stroke="#44403a" strokeWidth="1.2" />
        <line x1="116" y1="120" x2="152" y2="138" stroke="#44403a" strokeWidth="1.2" />
        <rect
          x="196"
          y="106"
          width="44"
          height="36"
          transform="skewY(-26) translate(0, 102)"
          fill="#f7f4eb"
          stroke="#1a1917"
          strokeWidth="1.2"
        />
        <circle cx="180" cy="64" r="6" fill="#c92a2a" />
        <text
          x="14"
          y="194"
          textAnchor="start"
          fontFamily="Arial Narrow, sans-serif"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.2"
          fill="#44403a"
        >
          STOREFRONT + REVIEW BOOSTER
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 360 205" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="360" height="205" fill="#1e1d1b" />
      <rect x="12" y="12" width="336" height="181" rx="4" fill="#252421" stroke="#706a60" strokeWidth="1" />
      <rect x="24" y="24" width="66" height="156" fill="#1a1917" stroke="#706a60" strokeWidth="1" />
      <line x1="34" y1="42" x2="78" y2="42" stroke="#f2eee3" strokeWidth="1.4" />
      <line x1="34" y1="58" x2="70" y2="58" stroke="#9e988c" strokeWidth="1.1" />
      <line x1="34" y1="72" x2="74" y2="72" stroke="#9e988c" strokeWidth="1.1" />
      <line x1="34" y1="86" x2="66" y2="86" stroke="#c92a2a" strokeWidth="1.4" />
      <rect x="102" y="24" width="144" height="92" fill="#1b1a18" stroke="#a69f92" strokeWidth="1.2" />
      <polyline points="114,96 142,74 168,84 202,46 234,62" fill="none" stroke="#f2eee3" strokeWidth="1.8" />
      <circle cx="202" cy="46" r="4" fill="#c92a2a" />
      <rect x="256" y="24" width="80" height="92" fill="#1b1a18" stroke="#a69f92" strokeWidth="1.2" />
      <circle cx="296" cy="70" r="22" fill="none" stroke="#f2eee3" strokeWidth="1.3" />
      <circle cx="296" cy="70" r="9" fill="none" stroke="#c92a2a" strokeWidth="1.5" />
      <rect x="102" y="126" width="234" height="54" fill="#181715" stroke="#706a60" strokeWidth="1.1" />
      <rect x="114" y="138" width="58" height="14" fill="#3a3731" stroke="#f2eee3" strokeWidth="0.9" />
      <rect x="180" y="138" width="82" height="14" fill="#c92a2a" fillOpacity="0.75" />
      <rect x="114" y="158" width="112" height="12" fill="#3a3731" />
      <text x="274" y="168" fontFamily="SF Mono, monospace" fontSize="8" fill="#d8d2c5">
        60FPS &middot; AI
      </text>
    </svg>
  )
}
