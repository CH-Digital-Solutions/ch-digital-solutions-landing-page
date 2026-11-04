import React, { useState } from 'react'
import {
  Globe,
  ShoppingCart,
  Smartphone,
  Cpu,
  Zap,
  ShieldCheck,
  ChevronRight,
  Monitor,
  Tablet,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Server,
  Layers,
  Activity,
  Workflow
} from 'lucide-react'
import './Services.css'

const servicesData = [
  {
    id: '01',
    title: 'Business & Landing Websites',
    description: 'Clean websites that explain your business clearly and help customers reach you easily.',
    icon: Globe,
  },
  {
    id: '02',
    title: 'E-Commerce Websites',
    description: 'Online stores to sell products, manage orders, and accept payments smoothly.',
    icon: ShoppingCart,
  },
  {
    id: '03',
    title: 'Mobile App Development',
    description: 'Simple and user-friendly mobile apps for customers or internal business use.',
    icon: Smartphone,
  },
  {
    id: '04',
    title: 'Custom Business Systems',
    description: 'Smart systems built around your workflows to reduce manual effort and simplify daily operations.',
    icon: Cpu,
  },
  {
    id: '05',
    title: 'Automation & Process Simplification',
    description: 'We automate repetitive tasks to improve workflow efficiency and reduce manual work.',
    icon: Zap,
  },
  {
    id: '06',
    title: 'System Maintenance & Growth Support',
    description: 'Ongoing support to keep your systems secure, updated, and ready to grow.',
    icon: ShieldCheck,
  },
]

export default function Services() {
  const [activeService, setActiveService] = useState(0)

  const handleServiceClick = (index) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 1024) {
      setActiveService(prev => prev === index ? -1 : index)
    } else {
      setActiveService(index)
    }
  }

  const renderServiceShowcase = (index) => {
    switch (index) {
      /* ═══ 01: Business & Landing Websites Showcase ═══ */
      case 0:
        return (
          <div className="chds-services__showcase" key="service-01">
            {/* Floating Badge: Custom Design */}
            <div className="chds-badge chds-badge--custom-design">
              <span style={{ fontSize: 9.5, color: '#a1a1aa', fontWeight: 600 }}>Custom Design</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
                <span style={{ fontSize: 9, color: '#ffffff', background: 'rgba(255,255,255,0.12)', padding: '2px 6px', borderRadius: 4 }}>• Homepage</span>
                <span style={{ fontSize: 8.5, color: '#71717a' }}>• Hero Section</span>
                <span style={{ fontSize: 8.5, color: '#71717a' }}>• Features</span>
              </div>
            </div>

            {/* Floating Badge: Performance */}
            <div className="chds-badge chds-badge--performance">
              <Zap size={14} color="#f59e0b" />
              <span style={{ fontSize: 9.5 }}>Fast Performance • <strong>98%</strong></span>
            </div>

            {/* Floating Badge: Responsive */}
            <div className="chds-badge chds-badge--responsive">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                <span style={{ fontSize: 9, color: '#a1a1aa', fontWeight: 600 }}>Responsive</span>
                <span className="chds-badge-status-dot" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#d4d4d8' }}>
                <Monitor size={14} />
                <Tablet size={13} />
                <Smartphone size={12} />
              </div>
              <span style={{ fontSize: 8, color: '#71717a' }}>Looks great on every device</span>
            </div>

            {/* MacBook Landing Page Mockup */}
            <div className="chds-laptop-stage">
              <div className="chds-laptop-frame">
                <div className="chds-laptop-screen-bezel">
                  <div style={{ width: 44, height: 4, background: '#18181b', borderRadius: 4, margin: '0 auto 6px' }} />
                  <div className="chds-laptop-web-content">
                    <div className="chds-web-nav">
                      <span style={{ fontWeight: 600, color: '#ffffff', fontSize: 10 }}>CH Digital Solutions</span>
                      <div style={{ display: 'flex', gap: 8, color: '#9ca3af', fontSize: 8 }}>
                        <span>Home</span>
                        <span>About</span>
                        <span>Services</span>
                        <span>Work</span>
                      </div>
                      <span style={{ background: '#ffffff', color: '#09090b', padding: '2px 8px', borderRadius: 9999, fontSize: 8, fontWeight: 600 }}>
                        Get Started →
                      </span>
                    </div>
                    <div className="chds-web-hero">
                      <span className="chds-web-hero-badge">MODERN WEBSITES</span>
                      <h4 className="chds-web-hero-title">Turn Your Ideas Into Impact</h4>
                      <p className="chds-web-hero-sub">
                        We build high-performance websites that help businesses grow and stand out.
                      </p>
                      <div className="chds-web-cta-row">
                        <span style={{ background: '#ffffff', color: '#000', padding: '4px 10px', borderRadius: 9999, fontSize: 8.5, fontWeight: 600 }}>
                          Get Started →
                        </span>
                        <span style={{ border: '1px solid rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: 9999, fontSize: 8.5 }}>
                          View Work
                        </span>
                      </div>
                      <div className="chds-web-stats-row">
                        <div>
                          <div className="chds-web-stat-val">50+</div>
                          <div className="chds-web-stat-lbl">Projects</div>
                        </div>
                        <div>
                          <div className="chds-web-stat-val">99%</div>
                          <div className="chds-web-stat-lbl">Satisfaction</div>
                        </div>
                        <div>
                          <div className="chds-web-stat-val">3+</div>
                          <div className="chds-web-stat-lbl">Years</div>
                        </div>
                        <div>
                          <div className="chds-web-stat-val">24/7</div>
                          <div className="chds-web-stat-lbl">Support</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="chds-laptop-chassis">
                  <div className="chds-laptop-notch-cutout" />
                </div>
              </div>
            </div>
          </div>
        )

      /* ═══ 02: E-Commerce Websites Showcase ═══ */
      case 1:
        return (
          <div className="chds-services__showcase" key="service-02">
            <div className="chds-ecom-stage">
              <div className="chds-ecom-header">
                <div>
                  <span style={{ fontSize: 8.5, color: '#34d399', fontWeight: 600, letterSpacing: '0.1em' }}>LIVE STOREFRONT</span>
                  <h4 style={{ margin: '2px 0 0', fontSize: 14, fontWeight: 700, color: '#ffffff' }}>Atelier Curated Goods</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#1c1c24', padding: '4px 10px', borderRadius: 9999, fontSize: 9 }}>
                  <ShoppingCart size={11} color="#34d399" />
                  <span>Cart (2) • $1,830</span>
                </div>
              </div>

              <div className="chds-ecom-grid">
                <div className="chds-ecom-card">
                  <div className="chds-ecom-img">⌚</div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: '#ffffff' }}>Chrono Automatic</span>
                  <span style={{ fontSize: 9, color: '#34d399' }}>$1,450</span>
                </div>
                <div className="chds-ecom-card">
                  <div className="chds-ecom-img">🎒</div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: '#ffffff' }}>Minimal Carryall</span>
                  <span style={{ fontSize: 9, color: '#34d399' }}>$380</span>
                </div>
                <div className="chds-ecom-card">
                  <div className="chds-ecom-img">🔊</div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: '#ffffff' }}>Monolith Speaker</span>
                  <span style={{ fontSize: 9, color: '#34d399' }}>$620</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 12 }}>
                <div style={{ display: 'flex', gap: 8, fontSize: 8.5, color: '#9ca3af' }}>
                  <span>✓ Stripe & UPI</span>
                  <span>✓ Real-time Inventory</span>
                  <span>✓ Global Shipping</span>
                </div>
                <span style={{ background: '#ffffff', color: '#000000', padding: '5px 12px', borderRadius: 9999, fontSize: 9, fontWeight: 600 }}>
                  Instant Checkout →
                </span>
              </div>
            </div>
          </div>
        )

      /* ═══ 03: Mobile App Development Showcase ═══ */
      case 2:
        return (
          <div className="chds-services__showcase" key="service-03">
            <div className="chds-mobile-stage">
              <div className="chds-srv-phone chds-srv-phone--1">
                <div className="chds-srv-phone-screen">
                  <div style={{ width: 40, height: 8, background: '#000000', borderRadius: 9999, margin: '0 auto 6px' }} />
                  <span style={{ fontSize: 8, color: '#9ca3af' }}>FINTECH MOBILE APP</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>$42,850.00</span>
                  <span style={{ fontSize: 7.5, color: '#10b981' }}>+18.4% this month</span>
                  <div style={{ height: 45, background: '#1c1c24', borderRadius: 8, padding: 6, marginTop: 4 }}>
                    <svg viewBox="0 0 100 30" width="100%" height="30" fill="none">
                      <path d="M 0 25 Q 25 10, 50 18 T 100 5" stroke="#38bdf8" strokeWidth="2" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 8, color: '#a1a1aa', marginTop: 4 }}>Recent Transactions</span>
                  <div style={{ background: '#1c1c24', padding: '4px 6px', borderRadius: 6, display: 'flex', justifyContent: 'space-between' }}>
                    <span>Acme Corp</span><span style={{ color: '#34d399' }}>+$1,200</span>
                  </div>
                </div>
              </div>

              <div className="chds-srv-phone chds-srv-phone--2">
                <div className="chds-srv-phone-screen" style={{ textAlign: 'center' }}>
                  <div style={{ width: 40, height: 8, background: '#000000', borderRadius: 9999, margin: '0 auto 6px' }} />
                  <span style={{ fontSize: 8, color: '#9ca3af' }}>ACTIVITY TRACKER</span>
                  <div style={{ margin: '8px auto', width: 60, height: 60, borderRadius: '50%', border: '4px solid #818cf8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 700 }}>8,420</span>
                  </div>
                  <span style={{ fontSize: 8, color: '#a1a1aa' }}>Daily Steps Goal • 84%</span>
                  <div style={{ background: '#1c1c24', padding: '6px', borderRadius: 6, marginTop: 10, fontSize: 8, color: '#d4d4d8' }}>
                    iOS & Android Native
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      /* ═══ 04: Custom Business Systems Showcase ═══ */
      case 3:
        return (
          <div className="chds-services__showcase" key="service-04">
            <div className="chds-erp-stage">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 10 }}>
                <div>
                  <span style={{ fontSize: 8.5, color: '#818cf8', fontWeight: 600, letterSpacing: '0.1em' }}>ENTERPRISE OPERATIONS</span>
                  <h4 style={{ margin: '2px 0 0', fontSize: 14, fontWeight: 700, color: '#ffffff' }}>Operations Central ERP</h4>
                </div>
                <span style={{ background: 'rgba(129,140,248,0.15)', color: '#818cf8', padding: '3px 8px', borderRadius: 6, fontSize: 8.5 }}>
                  Role: Administrator
                </span>
              </div>

              <div className="chds-erp-metrics-grid">
                <div className="chds-erp-metric">
                  <div style={{ fontSize: 7.5, color: '#71717a' }}>Active Clients</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff' }}>128</div>
                </div>
                <div className="chds-erp-metric">
                  <div style={{ fontSize: 7.5, color: '#71717a' }}>Open Invoices</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff' }}>$94,200</div>
                </div>
                <div className="chds-erp-metric">
                  <div style={{ fontSize: 7.5, color: '#71717a' }}>Efficiency</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#34d399' }}>96.8%</div>
                </div>
                <div className="chds-erp-metric">
                  <div style={{ fontSize: 7.5, color: '#71717a' }}>Active Tasks</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff' }}>42</div>
                </div>
              </div>

              <div style={{ background: '#141419', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 9.5, fontWeight: 600, marginBottom: 8, color: '#f4f4f5' }}>Project Execution Pipeline</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 8.5 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a1a1aa' }}>
                    <span>Client Onboarding System</span><span style={{ color: '#34d399' }}>Completed</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a1a1aa' }}>
                    <span>Automated Invoicing Engine</span><span style={{ color: '#38bdf8' }}>In Progress (82%)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a1a1aa' }}>
                    <span>Role-Based Permissions</span><span style={{ color: '#fbbf24' }}>Testing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      /* ═══ 05: Automation & Process Simplification Showcase ═══ */
      case 4:
        return (
          <div className="chds-services__showcase" key="service-05">
            <div className="chds-flow-stage">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 9, color: '#f59e0b', fontWeight: 600, letterSpacing: '0.1em' }}>AUTOMATION WORKFLOW</span>
                <span style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b', padding: '3px 8px', borderRadius: 9999, fontSize: 8.5 }}>
                  Active • Triggering
                </span>
              </div>

              <div className="chds-flow-canvas">
                {/* Step 1: Inbound Lead Trigger */}
                <div className="chds-flow-node">
                  <Zap size={14} color="#f59e0b" />
                  <div>
                    <div style={{ fontSize: 9.5, fontWeight: 600, color: '#ffffff' }}>Trigger: Inbound Webhook</div>
                    <div style={{ fontSize: 8, color: '#71717a' }}>Form submission or WhatsApp inquiry</div>
                  </div>
                </div>

                {/* Connector Line */}
                <svg width="2" height="24">
                  <line x1="1" y1="0" x2="1" y2="24" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />
                </svg>

                {/* Step 2: AI Intent Qualifier */}
                <div className="chds-flow-node">
                  <Sparkles size={14} color="#38bdf8" />
                  <div>
                    <div style={{ fontSize: 9.5, fontWeight: 600, color: '#ffffff' }}>AI Qualification & Scoring</div>
                    <div style={{ fontSize: 8, color: '#71717a' }}>Instant sentiment & budget extraction</div>
                  </div>
                </div>

                {/* Connector Branch Line */}
                <svg width="2" height="24">
                  <line x1="1" y1="0" x2="1" y2="24" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
                </svg>

                {/* Step 3: Branching Parallel Actions */}
                <div className="chds-flow-branch-row">
                  <div className="chds-flow-node" style={{ flex: 1 }}>
                    <CheckCircle2 size={13} color="#34d399" />
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 600, color: '#ffffff' }}>Instant WhatsApp Reply</div>
                      <div style={{ fontSize: 7.5, color: '#71717a' }}>Sent in &lt; 2 seconds</div>
                    </div>
                  </div>
                  <div className="chds-flow-node" style={{ flex: 1 }}>
                    <Server size={13} color="#a855f7" />
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 600, color: '#ffffff' }}>CRM Auto-Sync</div>
                      <div style={{ fontSize: 7.5, color: '#71717a' }}>Lead logged with stage</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      /* ═══ 06: System Maintenance & Growth Support Showcase ═══ */
      case 5:
        return (
          <div className="chds-services__showcase" key="service-06">
            <div className="chds-maint-stage">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 9, color: '#10b981', fontWeight: 600, letterSpacing: '0.1em' }}>INFRASTRUCTURE HEALTH</span>
                <span style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', padding: '3px 8px', borderRadius: 9999, fontSize: 8.5 }}>
                  All Systems Operational
                </span>
              </div>

              <div className="chds-maint-status-card">
                <div>
                  <div style={{ fontSize: 8, color: '#71717a', textTransform: 'uppercase' }}>Global System Uptime</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: '#ffffff' }}>99.99%</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 8, color: '#71717a' }}>Response Time</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#10b981' }}>18ms avg</div>
                </div>
              </div>

              <div className="chds-maint-checks-grid">
                <div className="chds-maint-check">
                  <ShieldCheck size={14} color="#10b981" />
                  <span style={{ fontSize: 9, fontWeight: 600, color: '#ffffff' }}>Security Shield</span>
                  <span style={{ fontSize: 8, color: '#71717a' }}>Zero vulnerabilities</span>
                </div>
                <div className="chds-maint-check">
                  <Server size={14} color="#38bdf8" />
                  <span style={{ fontSize: 9, fontWeight: 600, color: '#ffffff' }}>Cloud Backups</span>
                  <span style={{ fontSize: 8, color: '#71717a' }}>Automated daily</span>
                </div>
                <div className="chds-maint-check">
                  <Activity size={14} color="#a855f7" />
                  <span style={{ fontSize: 9, fontWeight: 600, color: '#ffffff' }}>24/7 Monitoring</span>
                  <span style={{ fontSize: 8, color: '#71717a' }}>Real-time alerts</span>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <section className="chds-services" id="services" aria-label="Our Services">
      {/* ── Cinematic Planetary Horizon Glow (Reference Background) ── */}
      <div className="chds-services__planet-glow" aria-hidden="true" />
      <svg
        className="chds-services__planet-arc"
        viewBox="0 0 980 980"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="490"
          cy="490"
          r="440"
          stroke="url(#planetEdgeGlow)"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="planetEdgeGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="chds-services__container">
        {/* ── Centered Header ── */}
        <div className="chds-services__header-centered">
          <div className="chds-services__eyebrow">OUR SERVICES</div>
          <h2 className="chds-services__title">Services built to scale your business</h2>
          <p className="chds-services__description">
            Custom web platforms, smart automation, and reliable systems built for real growth
          </p>
        </div>

        {/* ── Two-Column Layout: Selector (Left) + Showcase (Right) ── */}
        <div className="chds-services__grid">
          {/* ── Left Column: Stacked Interactive Service Selector (~38% width on desktop) ── */}
          <div className="chds-services__left">
            <div className="chds-services__list" role="tablist" aria-orientation="vertical">
              {servicesData.map((service, index) => {
                const Icon = service.icon
                const isActive = activeService === index

                return (
                  <div
                    key={service.id}
                    role="button"
                    tabIndex={0}
                    id={`service-tab-${service.id}`}
                    aria-selected={isActive}
                    aria-expanded={isActive}
                    aria-controls={`service-panel-${service.id}`}
                    className="chds-services__option"
                    onClick={() => handleServiceClick(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleServiceClick(index)
                      }
                    }}
                  >
                    <div className="chds-services__option-top">
                      <div className="chds-services__option-icon">
                        <Icon size={18} />
                      </div>
                      <span className="chds-services__option-title">{service.title}</span>
                      <ChevronRight size={18} className="chds-services__option-chevron" />
                    </div>

                    {isActive && (
                      <div
                        id={`service-panel-${service.id}`}
                        role="tabpanel"
                        aria-labelledby={`service-tab-${service.id}`}
                        className="chds-services__option-desc"
                      >
                        <p className="chds-services__option-text">
                          {service.description}
                        </p>

                        {/* Mobile-Only Inlined Showcase: displays directly here with the text on mobile */}
                        <div className="chds-services__mobile-showcase">
                          {renderServiceShowcase(index)}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Right Column: Interactive Showcase Canvas (~62% width, Desktop Only) ── */}
          <div className="chds-services__right" aria-live="polite">
            {renderServiceShowcase(activeService)}
          </div>
        </div>

      </div>
    </section>
  )
}
