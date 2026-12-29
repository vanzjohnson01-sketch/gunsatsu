export function AnimeCoderScene() {
  return (
    <svg
      className="anime-coder-svg"
      viewBox="0 0 920 340"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="coderHatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1a1917" strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
        <pattern
          id="hairHatch"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(24)"
        >
          <line x1="0" y1="0" x2="0" y2="4" stroke="#1a1917" strokeOpacity="0.28" strokeWidth="1.2" />
        </pattern>
      </defs>

      {/* Subtle studio desk surface & perspective guide lines */}
      <polygon
        points="40,262 880,262 910,340 10,340"
        fill="#e7e1d2"
        fillOpacity="0.92"
        stroke="#1a1917"
        strokeWidth="1.8"
      />
      <line x1="170" y1="262" x2="110" y2="340" stroke="#44403a" strokeOpacity="0.25" strokeWidth="1.1" />
      <line x1="740" y1="262" x2="800" y2="340" stroke="#44403a" strokeOpacity="0.25" strokeWidth="1.1" />

      {/* =====================================================================
          DESKTOP CODE MONITOR (LEFT-CENTER, ANGLED TOWARD DEVELOPER)
         ===================================================================== */}
      <g className="desk-monitor">
        {/* Cables */}
        <path
          d="M275 268 C295 292 332 294 358 272"
          fill="none"
          stroke="#1a1917"
          strokeWidth="1.7"
        />
        <path
          d="M262 270 C282 302 325 304 368 282"
          fill="none"
          stroke="#44403a"
          strokeWidth="1.2"
        />

        {/* Monitor stand & base */}
        <polygon points="222,272 288,266 296,282 214,288" fill="#d9d3c3" stroke="#1a1917" strokeWidth="1.6" />
        <polygon points="244,234 268,232 272,272 240,275" fill="#cbc4b2" stroke="#1a1917" strokeWidth="1.6" />

        {/* Monitor outer casing (3D perspective) */}
        <polygon points="154,104 328,118 334,242 166,260" fill="#dcd6c6" stroke="#1a1917" strokeWidth="2.2" />
        <polygon points="146,108 154,104 166,260 156,256" fill="#bdb6a4" stroke="#1a1917" strokeWidth="1.8" />

        {/* Dark IDE Screen Bezel */}
        <polygon points="164,116 320,128 325,233 175,248" fill="#1d1c1a" stroke="#1a1917" strokeWidth="1.5" />

        {/* Animated Live Typing Code Lines inside Monitor */}
        <g transform="skewY(4.2)">
          {/* Editor top bar */}
          <rect x="174" y="109" width="138" height="10" fill="#2c2a26" />
          <circle cx="180" cy="114" r="2" fill="#c92a2a" />
          <circle cx="187" cy="114" r="2" fill="#8f897e" />
          <circle cx="194" cy="114" r="2" fill="#8f897e" />

          {/* Sidebar line numbers */}
          <rect x="174" y="121" width="18" height="103" fill="#24221f" />

          {/* Live animated code lines (pure GPU scaleX) */}
          <g className="code-lines">
            <rect className="code-line cl-1" x="198" y="127" width="66" height="4.5" rx="1" fill="#c92a2a" />
            <rect className="code-line cl-2" x="206" y="138" width="94" height="4.5" rx="1" fill="#e8e2d3" />
            <rect className="code-line cl-3" x="206" y="149" width="76" height="4.5" rx="1" fill="#a69f92" />
            <rect className="code-line cl-4" x="214" y="160" width="84" height="4.5" rx="1" fill="#f2eee3" />
            <rect className="code-line cl-5" x="214" y="171" width="58" height="4.5" rx="1" fill="#c92a2a" />
            <rect className="code-line cl-6" x="206" y="182" width="92" height="4.5" rx="1" fill="#d8d2c5" />
            <rect className="code-line cl-7" x="198" y="193" width="62" height="4.5" rx="1" fill="#f2eee3" />
            <rect className="code-cursor" x="264" y="192" width="6" height="6.5" fill="#c92a2a" />
          </g>

          {/* Mini terminal preview box on lower-right of monitor */}
          <rect x="242" y="198" width="68" height="24" fill="#141311" stroke="#706a60" strokeWidth="0.9" />
          <line x1="248" y1="206" x2="292" y2="206" stroke="#c92a2a" strokeWidth="1.6" />
          <line x1="248" y1="213" x2="282" y2="213" stroke="#d8d2c5" strokeWidth="1.2" />
        </g>
      </g>

      {/* =====================================================================
          COFFEE MUG WITH RISING ANIME STEAM + SKETCH PAPERS ON DESK
         ===================================================================== */}
      <g className="desk-props">
        {/* Scattered storyboard sketch notes */}
        <polygon points="104,284 198,274 222,306 122,318" fill="#f6f2e8" stroke="#1a1917" strokeWidth="1.4" />
        <line x1="122" y1="292" x2="184" y2="286" stroke="#706a60" strokeWidth="1" />
        <line x1="128" y1="301" x2="192" y2="295" stroke="#706a60" strokeWidth="1" />

        <polygon points="396,294 494,290 518,324 416,328" fill="#f6f2e8" stroke="#1a1917" strokeWidth="1.4" />
        <line x1="414" y1="304" x2="482" y2="301" stroke="#706a60" strokeWidth="1" />
        <line x1="420" y1="313" x2="490" y2="310" stroke="#706a60" strokeWidth="1" />

        {/* Coffee mug */}
        <g transform="translate(318, 258)">
          <path
            className="mug-steam ms-1"
            d="M12 -4 Q6 -14 13 -24 Q19 -34 12 -44"
            fill="none"
            stroke="#706a60"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            className="mug-steam ms-2"
            d="M24 -2 Q30 -12 23 -22 Q17 -32 24 -42"
            fill="none"
            stroke="#706a60"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path d="M36 10 C47 10 47 32 36 32" fill="none" stroke="#1a1917" strokeWidth="2.2" />
          <rect x="2" y="2" width="34" height="40" rx="4" fill="#f2eee3" stroke="#1a1917" strokeWidth="1.8" />
          <ellipse cx="19" cy="3" rx="17" ry="4.5" fill="#d8d1c0" stroke="#1a1917" strokeWidth="1.5" />
          <ellipse cx="19" cy="4" rx="12" ry="2.6" fill="#44403a" />
        </g>
      </g>

      {/* =====================================================================
          OPEN LAPTOP ON DESK (CENTER)
         ===================================================================== */}
      <g className="desk-laptop">
        {/* Laptop lid / screen */}
        <polygon points="348,176 410,162 456,266 392,282" fill="#e5dfd0" stroke="#1a1917" strokeWidth="2" />
        <polygon points="357,183 406,172 446,260 398,272" fill="#232220" stroke="#1a1917" strokeWidth="1.2" />
        {/* Laptop code reflection lines */}
        <g className="laptop-screen-glow">
          <line x1="368" y1="196" x2="404" y2="188" stroke="#f2eee3" strokeWidth="2" />
          <line x1="373" y1="208" x2="414" y2="198" stroke="#c92a2a" strokeWidth="2" />
          <line x1="379" y1="220" x2="418" y2="210" stroke="#c8c2b4" strokeWidth="1.6" />
          <line x1="384" y1="232" x2="426" y2="222" stroke="#f2eee3" strokeWidth="1.8" />
          <line x1="390" y1="244" x2="422" y2="236" stroke="#a69f92" strokeWidth="1.5" />
        </g>
        {/* Laptop keyboard base */}
        <polygon points="392,282 456,266 566,274 516,294" fill="#d9d3c3" stroke="#1a1917" strokeWidth="2" />
        <polygon points="392,282 516,294 516,300 392,288" fill="#bfb8a6" stroke="#1a1917" strokeWidth="1.6" />
        {/* Keyboard grid hints */}
        <line x1="422" y1="278" x2="528" y2="286" stroke="#44403a" strokeWidth="1.1" strokeDasharray="6 4" />
        <line x1="436" y1="273" x2="538" y2="280" stroke="#44403a" strokeWidth="1.1" strokeDasharray="6 4" />

        {/* Subtle anime typing rhythm sparks above keyboard */}
        <g className="type-spark" stroke="#c92a2a" strokeWidth="1.4" strokeLinecap="round">
          <line x1="458" y1="252" x2="452" y2="242" />
          <line x1="472" y1="248" x2="472" y2="238" />
          <line x1="486" y1="253" x2="493" y2="244" />
        </g>
      </g>

      {/* =====================================================================
          OFFICE CHAIR (BEHIND DEVELOPER)
         ===================================================================== */}
      <g className="studio-chair">
        <path
          d="M718 148 C760 152 778 190 774 268 L764 338 L664 338 L686 218 C692 178 702 150 718 148 Z"
          fill="#d6cfc0"
          stroke="#1a1917"
          strokeWidth="2.2"
        />
        <path
          d="M726 164 C754 170 764 202 760 274 L752 336"
          fill="none"
          stroke="#44403a"
          strokeWidth="1.4"
        />
        <path
          d="M714 152 C746 158 762 192 758 268 L748 336 L678 336 L696 220 Z"
          fill="url(#coderHatch)"
        />
      </g>

      {/* =====================================================================
          1990s ANIME DEVELOPER CHARACTER — ARTICULATED FOR ZERO-LAG TYPING
         ===================================================================== */}
      <g className="anime-dev">
        {/* Back/Left Arm typing on keyboard */}
        <g className="dev-arm-left">
          <path
            d="M598 188 L560 246 L484 252 C472 252 466 258 466 264 L502 268 L578 266 L622 216 Z"
            fill="#ebe5d7"
            stroke="#1a1917"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Left fingers */}
          <path
            d="M466 264 C462 268 466 273 476 272 L496 269"
            fill="#f5f1e6"
            stroke="#1a1917"
            strokeWidth="1.6"
          />
        </g>

        {/* Breathing Torso + 90s Collared Short-Sleeve Shirt */}
        <g className="dev-torso">
          {/* Shirt body */}
          <path
            d="M622 126 C648 118 678 134 696 168 C714 206 720 264 712 338 L578 338 C584 282 590 236 602 184 C606 162 612 140 622 126 Z"
            fill="#f4f0e4"
            stroke="#1a1917"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Pencil shadow wash on back of shirt */}
          <path
            d="M656 132 C682 146 700 186 706 252 L704 338 L644 338 C654 274 658 214 650 162 Z"
            fill="url(#coderHatch)"
          />
          {/* Shirt folds & sketch creases */}
          <path d="M624 196 Q642 222 630 256" fill="none" stroke="#44403a" strokeWidth="1.3" />
          <path d="M670 218 Q684 252 676 290" fill="none" stroke="#44403a" strokeWidth="1.2" />

          {/* Shirt collar */}
          <path
            d="M614 128 L636 106 L654 120 L632 144 Z"
            fill="#f8f5ec"
            stroke="#1a1917"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M616 144 L604 176" fill="none" stroke="#1a1917" strokeWidth="1.5" />

          {/* Neck */}
          <path
            d="M594 114 L600 144 L628 134 L636 108 Z"
            fill="#f3eee2"
            stroke="#1a1917"
            strokeWidth="1.8"
          />
          <path d="M598 124 Q612 128 626 118" fill="none" stroke="#44403a" strokeWidth="1.1" />

          {/* Articulated Head (subtle focused nod + eye blink) */}
          <g className="dev-head">
            {/* Face profile (facing left toward monitor/laptop) */}
            <path
              d="M558 58 C556 76 556 84 550 96 C548 100 552 103 558 104 C558 110 560 116 562 122 C565 130 574 134 588 130 C606 125 620 112 626 92 C630 74 622 52 598 46 C576 42 560 48 558 58 Z"
              fill="#f7f3e8"
              stroke="#1a1917"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Jawline & cheek soft pencil shade */}
            <path
              d="M566 124 C578 128 594 124 606 112"
              fill="none"
              stroke="#44403a"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
            {/* Mouth (focused expression) */}
            <path d="M559 114 Q565 114 570 112" fill="none" stroke="#1a1917" strokeWidth="1.5" strokeLinecap="round" />

            {/* Eye + Eyebrow + Blinking Eyelid */}
            <path d="M557 78 L575 76" fill="none" stroke="#1a1917" strokeWidth="2.1" strokeLinecap="round" />
            <g className="dev-eye">
              <ellipse cx="566" cy="87" rx="5.2" ry="4.4" fill="#ffffff" stroke="#1a1917" strokeWidth="1.4" />
              <circle cx="564.5" cy="87" r="2.7" fill="#1a1917" />
              <circle cx="563.5" cy="85.8" r="0.9" fill="#ffffff" />
              {/* Animated upper eyelid for natural blink */}
              <rect className="dev-eyelid" x="559" y="81" width="14" height="12" fill="#f7f3e8" />
            </g>

            {/* Ear */}
            <path
              d="M604 82 C614 78 618 92 612 103 C608 108 601 106 600 100"
              fill="#f4efe2"
              stroke="#1a1917"
              strokeWidth="1.7"
            />
            <path d="M606 88 Q610 92 606 98" fill="none" stroke="#44403a" strokeWidth="1.1" />
            {/* Small ear stud accent like reference */}
            <circle cx="606" cy="103" r="1.4" fill="#1a1917" />

            {/* Classic 1990s Anime Layered Spiky Hair */}
            <path
              d="M556 72 L542 74 L552 60 L536 58 L552 44 C562 28 584 20 606 24 L602 16 L622 26 C644 34 658 56 654 84 C652 96 644 106 634 114 L634 100 C626 106 620 108 616 106 C622 92 622 80 612 74 L604 82 L598 70 L586 80 L582 64 L568 74 L564 62 Z"
              fill="#3e3b36"
              stroke="#1a1917"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Hair pencil highlights & strand lines */}
            <path
              d="M562 48 Q588 30 618 38 M574 56 Q604 42 632 56 M614 48 Q640 60 642 86"
              fill="none"
              stroke="#f0ece1"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <path
              d="M558 52 C578 32 612 28 638 48 C648 64 646 86 636 102"
              fill="url(#hairHatch)"
            />
          </g>

          {/* Foreground/Right Short Sleeve */}
          <path
            d="M622 152 C644 148 666 164 674 200 L666 238 L610 232 L612 184 Z"
            fill="#f7f3e8"
            stroke="#1a1917"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M614 224 L668 230" fill="none" stroke="#44403a" strokeWidth="1.2" />
        </g>

        {/* Foreground/Right Arm + Hand actively typing on keyboard */}
        <g className="dev-arm-right">
          <path
            d="M614 226 L658 232 L646 276 C642 288 632 294 616 294 L502 282 L472 282 C464 282 462 274 470 268 L508 262 L606 266 Z"
            fill="#f6f2e8"
            stroke="#1a1917"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Forearm pencil shading */}
          <path d="M524 278 L628 286" fill="none" stroke="#44403a" strokeOpacity="0.5" strokeWidth="1.2" />
          {/* Right hand & fingers tapping keys */}
          <path
            d="M472 268 L458 273 C454 276 458 282 466 281 L486 280"
            fill="#f7f3e8"
            stroke="#1a1917"
            strokeWidth="1.7"
          />
          <line x1="468" y1="274" x2="482" y2="274" stroke="#1a1917" strokeWidth="1.1" />
        </g>

        {/* Chair Armrest in foreground */}
        <path
          d="M648 310 C674 300 726 300 756 312 C762 316 760 326 748 326 L652 324 C642 322 642 314 648 310 Z"
          fill="#c9c2b0"
          stroke="#1a1917"
          strokeWidth="2"
        />
      </g>
    </svg>
  )
}
