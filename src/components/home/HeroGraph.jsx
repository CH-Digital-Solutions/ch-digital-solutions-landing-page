import React from 'react'

/**
 * HeroGraph — High-fidelity monochrome operations throughput graph panel.
 * Contains strictly:
 * 1. The authentic CHDS symbol mark ONLY (no text/wordmark).
 * 2. Primary smooth white curve with glowing terminal dot & translucent gradient fill.
 * 3. Dashed gray comparison curve.
 * 4. Subtle scale grid (12k, 10k, 8k, 6k).
 * 5. Weekday indicators (MON, TUE, WED, THU, FRI).
 */
export default function HeroGraph() {
  return (
    <div className="chds-hero__graph-panel" role="region" aria-label="Operations throughput visualization">
      {/* Top Left: Authentic CHDS symbol mark only */}
      <div className="chds-hero__graph-header">
        <img
          src="/ch_logo_d.webp"
          alt="CHDS Symbol"
          className="chds-hero__graph-symbol"
          width="28"
          height="28"
          loading="eager"
        />
      </div>

      {/* SVG Chart */}
      <div className="chds-hero__graph-chart-wrap">
        <svg
          className="chds-hero__graph-svg"
          viewBox="0 0 960 380"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            {/* Primary line gradient fill */}
            <linearGradient id="primaryCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.09" />
              <stop offset="85%" stopColor="#ffffff" stopOpacity="0.01" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            {/* Glowing filter for primary curve */}
            <filter id="primaryGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#ffffff" floodOpacity="0.5" />
            </filter>

            {/* Glowing filter for terminal point */}
            <filter id="pointGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#ffffff" floodOpacity="0.9" />
            </filter>
          </defs>

          {/* Grid lines: Horizontal */}
          <g className="chds-hero__grid-lines" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1">
            <line x1="100" y1="75" x2="900" y2="75" />
            <line x1="100" y1="140" x2="900" y2="140" />
            <line x1="100" y1="205" x2="900" y2="205" />
            <line x1="100" y1="270" x2="900" y2="270" />
            {/* Base line */}
            <line x1="100" y1="315" x2="900" y2="315" stroke="rgba(255, 255, 255, 0.16)" />
          </g>

          {/* Grid lines: Vertical */}
          <g className="chds-hero__grid-vertical" stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1" strokeDasharray="3 4">
            <line x1="110" y1="75" x2="110" y2="315" />
            <line x1="305" y1="75" x2="305" y2="315" />
            <line x1="500" y1="75" x2="500" y2="315" />
            <line x1="695" y1="75" x2="695" y2="315" />
            <line x1="885" y1="75" x2="885" y2="315" />
          </g>

          {/* Y-Axis scale labels */}
          <g className="chds-hero__axis-labels" fill="rgba(255, 255, 255, 0.45)" fontSize="13" fontFamily="inherit" textAnchor="end">
            <text x="82" y="80">12k</text>
            <text x="82" y="145">10k</text>
            <text x="82" y="210">8k</text>
            <text x="82" y="275">6k</text>
          </g>

          {/* X-Axis weekday labels */}
          <g className="chds-hero__axis-labels" fill="rgba(255, 255, 255, 0.42)" fontSize="11.5" letterSpacing="0.08em" fontFamily="inherit" textAnchor="middle">
            <text x="110" y="344">MON</text>
            <text x="305" y="344">TUE</text>
            <text x="500" y="344">WED</text>
            <text x="695" y="344">THU</text>
            <text x="885" y="344">FRI</text>
          </g>

          {/* Comparison Line (Dashed Gray) */}
          <path
            d="M 110 270 C 170 260, 225 225, 275 225 C 335 225, 385 255, 435 255 C 500 255, 565 165, 630 165 C 690 165, 750 200, 805 200 C 840 200, 865 180, 885 175"
            fill="none"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="1.8"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />

          {/* Primary Curve: Fill Area */}
          <path
            d="M 110 280 C 175 280, 225 190, 280 190 C 335 190, 365 230, 415 230 C 475 230, 495 115, 545 115 C 600 115, 625 190, 680 190 C 740 190, 810 95, 885 95 L 885 315 L 110 315 Z"
            fill="url(#primaryCurveFill)"
          />

          {/* Primary Curve: Stroke */}
          <path
            d="M 110 280 C 175 280, 225 190, 280 190 C 335 190, 365 230, 415 230 C 475 230, 495 115, 545 115 C 600 115, 625 190, 680 190 C 740 190, 810 95, 885 95"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#primaryGlow)"
          />

          {/* Terminal glowing point on primary line */}
          <g filter="url(#pointGlow)">
            <circle cx="885" cy="95" r="9" fill="#ffffff" fillOpacity="0.22" />
            <circle cx="885" cy="95" r="4.5" fill="#ffffff" />
          </g>
        </svg>
      </div>
    </div>
  )
}
