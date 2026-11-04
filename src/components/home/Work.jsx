import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './Work.css'

/* ── 7 Official Projects Schema ── */
// Row 1: STMS + BloomTale + MindSeeds Tutorials (Core established projects)
const row1Projects = [
  {
    id: 'stms',
    slug: 'stms',
    name: 'STMS',
    category: 'MANAGEMENT SYSTEM',
    filterCategories: ['Custom Systems', 'Business'],
    url: '/project/stms',
    iconBg: '#ea580c',
    logoUrl: '/workCover/Logos/stms-logo.svg',
    glowColor: 'rgba(234, 88, 12, 0.28)',
    mockupImage: '/Coverpage/STMS Mockup.webp',
  },
  {
    id: 'bloomtale',
    slug: 'bloomtale',
    name: 'BloomTale',
    category: 'E-COMMERCE',
    filterCategories: ['E-Commerce', 'Business'],
    url: '/project/bloomtale',
    iconBg: '#e86b85',
    logoUrl: '/workCover/Logos/bloomtale-logo.svg',
    glowColor: 'rgba(244, 114, 182, 0.25)',
    mockupImage: '/Coverpage/Bloomtale Mockups.webp',
  },
  {
    id: 'mindseeds',
    slug: 'mindseeds-tutorials',
    name: 'MindSeeds Tutorials',
    category: 'COACHING AUTOMATION',
    filterCategories: ['Education', 'Custom Systems'],
    url: '/project/mindseeds-tutorials',
    iconBg: '#7c3aed',
    logoUrl: '/workCover/Logos/mindseeds-logo.svg',
    glowColor: 'rgba(139, 92, 246, 0.25)',
    mockupImage: '/Coverpage/Mindseeds Mockup.webp',
  }
]

// Row 2: Dreamers Classes + Muntazar Classes + Zevika + Chhota School (New additions)
const row2Projects = [
  {
    id: 'dreamers',
    slug: 'dreamers-classes',
    name: 'Dreamers Classes',
    category: 'COACHING ERP',
    filterCategories: ['Education', 'Custom Systems'],
    url: '/project/dreamers-classes',
    iconBg: '#1e40af',
    logoUrl: '/workCover/Logos/dreamers-logo.svg',
    glowColor: 'rgba(37, 99, 235, 0.32)',
    mockupImage: '/Coverpage/Dreamers Classes Mockup.webp',
  },
  {
    id: 'muntazar',
    slug: 'muntazar-classes',
    name: 'Muntazar Classes',
    category: 'EDUCATION PORTAL',
    filterCategories: ['Education', 'Business'],
    url: '/project/muntazar-classes',
    iconBg: '#059669',
    logoUrl: '/workCover/Logos/muntazar-logo.svg',
    glowColor: 'rgba(16, 185, 129, 0.3)',
    mockupImage: '/Coverpage/Muntazar Classes Mockup.webp',
  },
  {
    id: 'zevika',
    slug: 'zevika',
    name: 'Zevika',
    category: 'BUSINESS & ERP',
    filterCategories: ['Business', 'Custom Systems'],
    url: '/project/zevika',
    iconBg: '#9333ea',
    logoUrl: '/workCover/Logos/zevika-logo.svg',
    glowColor: 'rgba(147, 51, 234, 0.3)',
    mockupImage: '/Coverpage/Zevika Mockup.webp',
  },
  {
    id: 'chhotaschool',
    slug: 'chhota-school',
    name: 'Chhota School',
    category: 'PRESCHOOL WEBSITE',
    filterCategories: ['Education', 'Business'],
    url: '/project/chhota-school',
    iconBg: '#0284c7',
    logoUrl: '/workCover/Logos/chhota-school-logo.svg',
    glowColor: 'rgba(14, 165, 233, 0.3)',
    mockupImage: '/Coverpage/Chhota School Mockup.webp',
  }
]

const filterTabs = [
  'All Projects',
  'Education',
  'Business',
  'E-Commerce',
  'Custom Systems'
]

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All Projects')
  const [hoveredCardId, setHoveredCardId] = useState(null)
  const [mobileActiveId, setMobileActiveId] = useState('stms')

  const filterMatches = (categories) => {
    if (activeFilter === 'All Projects') return true
    return categories.includes(activeFilter)
  }

  const renderProjectCard = (proj) => {
    const isMatch = filterMatches(proj.filterCategories)
    const isHovered = hoveredCardId === proj.id
    const isMobileActive = mobileActiveId === proj.id

    return (
      <Link
        key={proj.id}
        to={proj.url}
        id={`work-card-${proj.id}`}
        className={`chds-work__card ${isHovered ? 'chds-work__card--hovered' : ''} ${isMobileActive ? 'chds-work__card--mobile-active' : ''}`}
        style={{
          '--card-glow': proj.glowColor,
          opacity: isMatch ? 1 : 0.28,
          pointerEvents: isMatch ? 'auto' : 'none'
        }}
        onMouseEnter={() => setHoveredCardId(proj.id)}
        onMouseLeave={() => setHoveredCardId(null)}
        onClick={(e) => {
          if (window.innerWidth <= 1024 && mobileActiveId !== proj.id) {
            e.preventDefault()
            setMobileActiveId(proj.id)
          }
        }}
        aria-label={`${proj.name} - ${proj.category}`}
      >
        <div className="chds-work__card-overlay" />

        {/* Top Info */}
        <div className="chds-work__card-info">
          <div
            className={`chds-work__card-icon ${proj.logoUrl ? 'chds-work__card-icon--logo-only' : ''}`}
            style={{
              background: proj.logoUrl ? 'transparent' : proj.iconBg,
              color: '#ffffff'
            }}
          >
            {proj.logoUrl ? (
              <img src={proj.logoUrl} alt={`${proj.name} Logo`} className="chds-work__icon-img" />
            ) : (
              <span className="chds-work__icon-letter">{proj.name.charAt(0)}</span>
            )}
          </div>
          <div className="chds-work__card-meta">
            <span className="chds-work__card-category">{proj.category}</span>
            <h3 className="chds-work__card-title">{proj.name}</h3>
          </div>
        </div>

        {/* Bottom Action CTA */}
        <div className="chds-work__card-action">
          <div className="chds-work__card-cta">
            <span className="chds-work__cta-text">View Case Study</span>
            <span className="chds-work__cta-circle">
              <ArrowRight size={15} />
            </span>
          </div>
        </div>

        {/* Right-Side Visual Showcase with Original Project Mockup */}
        <div className="chds-work__visual-wrap">
          <div
            className="chds-work-glow"
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle, ${proj.glowColor}, transparent 70%)`,
              opacity: 0.65,
              pointerEvents: 'none'
            }}
          />
          <div className="chds-work-mockup-stage">
            <img
              src={proj.mockupImage}
              alt={`${proj.name} Original Mockup`}
              className="chds-work-mockup-img"
              loading="lazy"
            />
          </div>
        </div>
      </Link>
    )
  }

  return (
    <section className="chds-work" id="work" aria-label="Featured Projects">
      <div className="chds-work__container">

        {/* ── Centered Header ── */}
        <div className="chds-work__header-centered">
          <div className="chds-work__eyebrow">FEATURED WORK</div>
          <h2 className="chds-work__title">Projects that define our standard</h2>
          <p className="chds-work__description">
            Custom systems, modern e-commerce, and high-performance digital platforms built for real businesses
          </p>
        </div>

        {/* ── Toolbar: Filter Chips (Centered) ── */}
        <div className="chds-work__toolbar">
          <div className="chds-work__filters" role="tablist" aria-label="Project Categories">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab}
                className={`chds-work__filter-chip ${activeFilter === tab ? 'chds-work__filter-chip--active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ── Expandable Gallery Grid (Only 3 Core Products on Landing Page) ── */}
        <div className="chds-work__gallery">
          <div
            className="chds-work__row chds-work__row--top"
            data-has-hover={hoveredCardId && row1Projects.some(p => p.id === hoveredCardId) ? 'true' : 'false'}
          >
            {row1Projects.map(renderProjectCard)}
          </div>
        </div>

        {/* ── Bottom Action: View All Projects Button ── */}
        <div className="chds-work__bottom-action">
          <Link
            to="/projects"
            className="chds-work__all-btn chds-work__all-btn--bottom"
            id="view-all-projects-btn"
          >
            <span>View All Projects</span>
            <span className="chds-work__all-arrow" aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  )
}
