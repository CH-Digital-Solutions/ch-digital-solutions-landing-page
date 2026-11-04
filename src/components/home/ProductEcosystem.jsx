import React, { useRef, useState, useEffect, useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, ShoppingBag, LayoutGrid, ArrowUpRight } from 'lucide-react'
import './Hero.css'

/* ── WhatsApp Vector Icon (Accurate monochrome brand icon with clear cutout) ── */
function WhatsAppIcon({ className = "w-4 h-4 text-white" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Inner phone handset */}
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.072.043.419-.101.824z" />
      {/* Outer speech bubble outline ring */}
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.434 5.174L2 22l4.981-1.307A9.944 9.944 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.25c-1.637 0-3.176-.499-4.46-1.353l-.32-.213-2.963.777.791-2.89-.234-.372A8.212 8.212 0 0 1 3.75 12c0-4.549 3.701-8.25 8.25-8.25s8.25 3.701 8.25 8.25-3.701 8.25-8.25 8.25z" />
    </svg>
  )
}

/* ── Four Connected Modules Data ── */
const MODULES = {
  topLeft: {
    id: 'education',
    title: 'Education Platforms',
    description: 'ClassControl, Nexamify',
    icon: GraduationCap,
    href: '/#products',
  },
  bottomLeft: {
    id: 'ecommerce',
    title: 'E-Commerce Solutions',
    description: 'Online Stores & Marketplaces',
    icon: ShoppingBag,
    href: '/ecommerce-website-development-mumbai',
  },
  topRight: {
    id: 'automation',
    title: 'Business Automation',
    description: 'Outvia (WhatsApp)',
    isWhatsApp: true,
    href: '/whatsapp-automation',
  },
  bottomRight: {
    id: 'erp',
    title: 'Custom ERPs',
    description: 'Inventory, Stock, Operations',
    icon: LayoutGrid,
    href: '/erp-software-development-mumbai',
  },
}

export default function ProductEcosystem() {
  const shouldReduceMotion = useReducedMotion()
  const filterId = useId()
  const maskId = useId()

  const containerRef = useRef(null)
  const tileRef = useRef(null)
  const cardTLRef = useRef(null)
  const cardBLRef = useRef(null)
  const cardTRRef = useRef(null)
  const cardBRRef = useRef(null)

  const [paths, setPaths] = useState([])
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 })
  const [isDesktop, setIsDesktop] = useState(true)

  // Measure and calculate exact curved connector paths between cards & center tile
  const updateConnectors = () => {
    if (!containerRef.current || !tileRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const tileRect = tileRef.current.getBoundingClientRect()

    const desktop = window.innerWidth >= 768
    setIsDesktop(desktop)
    if (!desktop) {
      setPaths([])
      return
    }

    if (
      !cardTLRef.current ||
      !cardBLRef.current ||
      !cardTRRef.current ||
      !cardBRRef.current
    ) return

    const tlRect = cardTLRef.current.getBoundingClientRect()
    const blRect = cardBLRef.current.getBoundingClientRect()
    const trRect = cardTRRef.current.getBoundingClientRect()
    const brRect = cardBRRef.current.getBoundingClientRect()

    // Anchors relative to container
    // Card 1 (Top-Left): exits right center -> Tile left side upper (36% height)
    const p1Start = {
      x: tlRect.right - containerRect.left,
      y: tlRect.top + tlRect.height * 0.5 - containerRect.top,
    }
    const p1End = {
      x: tileRect.left - containerRect.left,
      y: tileRect.top + tileRect.height * 0.36 - containerRect.top,
    }

    // Card 2 (Bottom-Left): exits right center -> Tile left side lower (64% height)
    const p2Start = {
      x: blRect.right - containerRect.left,
      y: blRect.top + blRect.height * 0.5 - containerRect.top,
    }
    const p2End = {
      x: tileRect.left - containerRect.left,
      y: tileRect.top + tileRect.height * 0.64 - containerRect.top,
    }

    // Card 3 (Top-Right): exits left center -> Tile right side upper (36% height)
    const p3Start = {
      x: trRect.left - containerRect.left,
      y: trRect.top + trRect.height * 0.5 - containerRect.top,
    }
    const p3End = {
      x: tileRect.right - containerRect.left,
      y: tileRect.top + tileRect.height * 0.36 - containerRect.top,
    }

    // Card 4 (Bottom-Right): exits left center -> Tile right side lower (64% height)
    const p4Start = {
      x: brRect.left - containerRect.left,
      y: brRect.top + brRect.height * 0.5 - containerRect.top,
    }
    const p4End = {
      x: tileRect.right - containerRect.left,
      y: tileRect.top + tileRect.height * 0.64 - containerRect.top,
    }

    // Cubic Bézier curves with smooth horizontal tangent
    const dx1 = p1End.x - p1Start.x
    const path1 = `M ${p1Start.x} ${p1Start.y} C ${p1Start.x + dx1 * 0.55} ${p1Start.y}, ${p1End.x - dx1 * 0.55} ${p1End.y}, ${p1End.x} ${p1End.y}`

    const dx2 = p2End.x - p2Start.x
    const path2 = `M ${p2Start.x} ${p2Start.y} C ${p2Start.x + dx2 * 0.55} ${p2Start.y}, ${p2End.x - dx2 * 0.55} ${p2End.y}, ${p2End.x} ${p2End.y}`

    const dx3 = p3Start.x - p3End.x
    const path3 = `M ${p3Start.x} ${p3Start.y} C ${p3Start.x - dx3 * 0.55} ${p3Start.y}, ${p3End.x + dx3 * 0.55} ${p3End.y}, ${p3End.x} ${p3End.y}`

    const dx4 = p4Start.x - p4End.x
    const path4 = `M ${p4Start.x} ${p4Start.y} C ${p4Start.x - dx4 * 0.55} ${p4Start.y}, ${p4End.x + dx4 * 0.55} ${p4End.y}, ${p4End.x} ${p4End.y}`

    setPaths([path1, path2, path3, path4])
    setSvgDimensions({ width: containerRect.width, height: containerRect.height })
  }

  useEffect(() => {
    updateConnectors()
    const timer = setTimeout(updateConnectors, 60)
    const timer2 = setTimeout(updateConnectors, 250)

    window.addEventListener('resize', updateConnectors)

    let observer
    if (containerRef.current && window.ResizeObserver) {
      observer = new ResizeObserver(updateConnectors)
      observer.observe(containerRef.current)
    }

    return () => {
      clearTimeout(timer)
      clearTimeout(timer2)
      window.removeEventListener('resize', updateConnectors)
      if (observer) observer.disconnect()
    }
  }, [])

  /* ── Background Dotted / Dashed Wave Curves (Soft & Subtle) ── */
  const waveCurves = []
  for (let i = 0; i < 14; i++) {
    const t = i / 13
    const yOff = (i - 6.5) * 11
    // Restrained subtle opacity: 0.03 to 0.12
    const opacity = 0.03 + 0.09 * Math.sin(t * Math.PI)
    const isDotted = i % 2 === 0
    const dash = i % 4 === 0 ? "1 6" : "1.5 5"
    const width = isDotted ? 0.85 : 0.7

    waveCurves.push({
      d: `M -80 ${300 + yOff * 1.1} C ${180 + i * 8} ${200 + yOff * 0.8}, ${420 + i * 5} ${360 + yOff * 0.9}, ${700 + i * 3} ${240 + yOff * 0.7} S ${1100 - i * 4} ${160 + yOff * 0.9}, 1450 ${260 + yOff * 1.2}`,
      stroke: `rgba(235, 235, 245, ${opacity.toFixed(3)})`,
      width,
      dash,
    })
  }

  return (
    <div className="chds-ecosystem-wrapper" ref={containerRef}>

      {/* ── Background Elements (Pure CSS + SVG, Low-Glare Luxury Glow) ── */}
      <div className="chds-ecosystem-bg" aria-hidden="true">
        {/* Ambient subtle center glow */}
        <div className="chds-ecosystem-bg__ambient-center" />

        {/* Far-left & Far-right gentle ambient blooms (reduced opacity) */}
        <div className="chds-ecosystem-bg__ambient-left" />
        <div className="chds-ecosystem-bg__ambient-right" />

        {/* Atmospheric Arcs on Left and Right Edges (Toned Down) */}
        <svg
          className="chds-ecosystem-bg__arcs"
          viewBox="0 0 1400 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id={`leftArcGrad-${filterId}`} x1="0" y1="0.1" x2="0.6" y2="0.9">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.30" />
              <stop offset="40%" stopColor="#ffffff" stopOpacity="0.12" />
              <stop offset="75%" stopColor="#ffffff" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={`rightArcGrad-${filterId}`} x1="1" y1="0.1" x2="0.4" y2="0.9">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.30" />
              <stop offset="40%" stopColor="#ffffff" stopOpacity="0.12" />
              <stop offset="75%" stopColor="#ffffff" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <filter id={`arcBloom-${filterId}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left atmospheric arc */}
          <ellipse
            cx="-60"
            cy="300"
            rx="380"
            ry="400"
            stroke={`url(#leftArcGrad-${filterId})`}
            strokeWidth="3"
            opacity="0.10"
            filter={`url(#arcBloom-${filterId})`}
          />
          <ellipse
            cx="-60"
            cy="300"
            rx="380"
            ry="400"
            stroke={`url(#leftArcGrad-${filterId})`}
            strokeWidth="1"
            opacity="0.40"
          />

          {/* Right atmospheric arc */}
          <ellipse
            cx="1460"
            cy="300"
            rx="380"
            ry="400"
            stroke={`url(#rightArcGrad-${filterId})`}
            strokeWidth="3"
            opacity="0.10"
            filter={`url(#arcBloom-${filterId})`}
          />
          <ellipse
            cx="1460"
            cy="300"
            rx="380"
            ry="400"
            stroke={`url(#rightArcGrad-${filterId})`}
            strokeWidth="1"
            opacity="0.40"
          />
        </svg>

        {/* Dotted Flowing Waves behind ecosystem cards */}
        <svg
          className="chds-ecosystem-bg__waves"
          viewBox="0 0 1400 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <radialGradient id={`${maskId}-radial`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="0.12" />
              <stop offset="50%" stopColor="white" stopOpacity="0.3" />
              <stop offset="85%" stopColor="white" stopOpacity="0.7" />
              <stop offset="100%" stopColor="white" stopOpacity="0.85" />
            </radialGradient>
            <mask id={`${maskId}-mask`}>
              <rect width="1400" height="600" fill={`url(#${maskId}-radial)`} />
            </mask>
          </defs>

          <g mask={`url(#${maskId}-mask)`}>
            {waveCurves.map((curve, idx) => (
              <path
                key={idx}
                d={curve.d}
                stroke={curve.stroke}
                strokeWidth={curve.width}
                strokeDasharray={curve.dash}
                strokeLinecap="round"
                className="chds-ecosystem-wave"
              />
            ))}
          </g>
        </svg>
      </div>

      {/* ── Curved Connector Lines (Inline SVG Bézier Curves) ── */}
      {isDesktop && paths.length > 0 && (
        <svg
          className="chds-ecosystem-connectors"
          style={{
            width: svgDimensions.width || '100%',
            height: svgDimensions.height || '100%',
          }}
          aria-hidden="true"
        >
          <defs>
            <filter id={`connectorGlow-${filterId}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id={`lineGrad-${filterId}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(230, 230, 240, 0.35)" />
              <stop offset="50%" stopColor="rgba(255, 255, 255, 0.85)" />
              <stop offset="100%" stopColor="rgba(230, 230, 240, 0.35)" />
            </linearGradient>
          </defs>

          {paths.map((p, idx) => (
            <g key={idx}>
              {/* Soft underlying subtle glow line */}
              <path
                d={p}
                fill="none"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="3.5"
                strokeLinecap="round"
                filter={`url(#connectorGlow-${filterId})`}
              />
              {/* Core crisp silver-white line */}
              <path
                d={p}
                fill="none"
                stroke={`url(#lineGrad-${filterId})`}
                strokeWidth="1.3"
                strokeLinecap="round"
                className="chds-ecosystem-connector-line"
              />
            </g>
          ))}
        </svg>
      )}

      {/* ── The Connected Product Ecosystem Grid ── */}
      <div className="chds-ecosystem-grid">

        {/* ── LEFT COLUMN: 2 MODULE CARDS ── */}
        <div className="chds-ecosystem-column chds-ecosystem-column--left">
          {/* Top-Left: Education Platforms */}
          <motion.a
            ref={cardTLRef}
            href={MODULES.topLeft.href}
            className="chds-ecosystem-card group"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chds-ecosystem-card__icon-box">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <div className="chds-ecosystem-card__content">
              <span className="chds-ecosystem-card__title">{MODULES.topLeft.title}</span>
              <span className="chds-ecosystem-card__desc">{MODULES.topLeft.description}</span>
            </div>
            <ArrowUpRight className="chds-ecosystem-card__arrow" />
          </motion.a>

          {/* Bottom-Left: E-Commerce Solutions */}
          <motion.a
            ref={cardBLRef}
            href={MODULES.bottomLeft.href}
            className="chds-ecosystem-card group"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chds-ecosystem-card__icon-box">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div className="chds-ecosystem-card__content">
              <span className="chds-ecosystem-card__title">{MODULES.bottomLeft.title}</span>
              <span className="chds-ecosystem-card__desc">{MODULES.bottomLeft.description}</span>
            </div>
            <ArrowUpRight className="chds-ecosystem-card__arrow" />
          </motion.a>
        </div>

        {/* ── CENTRE: CENTRAL LOGO TILE (STRICTLY LOGO ONLY) ── */}
        <div className="chds-ecosystem-center">
          <motion.div
            ref={tileRef}
            className="chds-ecosystem-tile"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* The authentic CH Digital Solutions logo artwork only */}
            <img
              src="/ch_logo_d.webp"
              alt="CH Digital Solutions"
              className="chds-ecosystem-tile__logo"
              loading="eager"
              width="80"
              height="80"
            />
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN: 2 MODULE CARDS ── */}
        <div className="chds-ecosystem-column chds-ecosystem-column--right">
          {/* Top-Right: Business Automation (Outvia WhatsApp) */}
          <motion.a
            ref={cardTRRef}
            href={MODULES.topRight.href}
            className="chds-ecosystem-card group"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chds-ecosystem-card__icon-box">
              <WhatsAppIcon className="w-4 h-4 text-white" />
            </div>
            <div className="chds-ecosystem-card__content">
              <span className="chds-ecosystem-card__title">{MODULES.topRight.title}</span>
              <span className="chds-ecosystem-card__desc">{MODULES.topRight.description}</span>
            </div>
            <ArrowUpRight className="chds-ecosystem-card__arrow" />
          </motion.a>

          {/* Bottom-Right: Custom ERPs */}
          <motion.a
            ref={cardBRRef}
            href={MODULES.bottomRight.href}
            className="chds-ecosystem-card group"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="chds-ecosystem-card__icon-box">
              <LayoutGrid className="w-4 h-4 text-white" />
            </div>
            <div className="chds-ecosystem-card__content">
              <span className="chds-ecosystem-card__title">{MODULES.bottomRight.title}</span>
              <span className="chds-ecosystem-card__desc">{MODULES.bottomRight.description}</span>
            </div>
            <ArrowUpRight className="chds-ecosystem-card__arrow" />
          </motion.a>
        </div>

      </div>

    </div>
  )
}
