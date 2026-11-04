import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart2,
  Users,
  CalendarCheck,
  CreditCard,
  TrendingUp,
  MessageSquare,
  Send,
  FileText,
  Headphones,
  LayoutGrid,
  Globe,
  Cpu,
  Layers,
  Network,
  QrCode,
  Utensils
} from 'lucide-react'
import './Products.css'

export default function Products() {
  return (
    <div className="chds-products" id="products">
      {/* ── Section Header ── */}
      <div className="chds-products__header">
        <div className="chds-products__eyebrow">OUR PRODUCTS</div>
        <h2 className="chds-products__title">Built by CH Digital Solutions</h2>
        <p className="chds-products__description">
          Purpose-built tools that solve real problems for real businesses
        </p>
      </div>

      {/* ── Apple-Inspired Bento Showcase Grid ── */}
      <div className="chds-products__grid">

        {/* ── CARD 1: ClassControl (Featured Full-Width Light Panel) ── */}
        <div className="chds-product-card chds-product-card--light chds-product-card--featured">
          <div className="chds-product-card__info">
            <div>
              <div className="chds-product-card__header">
                <div className="chds-product-card__icon-box" style={{ background: '#0A0E8E' }}>
                  <img
                    src="/products/ClassControl logo square.svg"
                    alt="ClassControl Logo"
                    className="chds-product-card__icon-img"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="chds-product-card__title">Class Control</h3>
                </div>
              </div>
              <p className="chds-product-card__desc">
                A complete management system for coaching institutes — handle students, attendance, fees, and daily operations from one place.
              </p>
            </div>

            <a
              href="https://www.classcontrol.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="chds-product-card__btn"
              id="product-btn-classcontrol"
            >
              <span>View Product</span>
              <span className="chds-product-card__btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="chds-product-card__visual">
            <div className="chds-featured-visual">
              {/* Angled Laptop Mockup with Dark Dashboard */}
              <div className="chds-featured-laptop-wrap">
                <div className="chds-laptop-mockup">
                  <div className="chds-laptop-screen">
                    <div className="chds-laptop-notch" />
                    <div className="chds-laptop-ui">
                      <div className="chds-laptop-topbar">
                        <span style={{ fontWeight: 600, color: '#818cf8', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#818cf8' }} />
                          ClassControl
                        </span>
                        <span style={{ color: '#6b7280', fontSize: 8.5 }}>Admin Dashboard</span>
                      </div>
                      <div className="chds-laptop-body">
                        <div className="chds-laptop-sidebar">
                          <div className="chds-laptop-nav-item chds-laptop-nav-item--active">Dashboard</div>
                          <div className="chds-laptop-nav-item">Students</div>
                          <div className="chds-laptop-nav-item">Batches</div>
                          <div className="chds-laptop-nav-item">Attendance</div>
                          <div className="chds-laptop-nav-item">Fees</div>
                          <div className="chds-laptop-nav-item">Reports</div>
                        </div>
                        <div className="chds-laptop-content">
                          <div className="chds-laptop-greeting">Good morning, Welcome back!</div>
                          <div className="chds-laptop-metrics">
                            <div className="chds-laptop-metric-card">
                              <div className="chds-laptop-metric-val">1,248</div>
                              <div className="chds-laptop-metric-lbl">Students</div>
                            </div>
                            <div className="chds-laptop-metric-card">
                              <div className="chds-laptop-metric-val">92%</div>
                              <div className="chds-laptop-metric-lbl">Attendance</div>
                            </div>
                            <div className="chds-laptop-metric-card">
                              <div className="chds-laptop-metric-val">₹2,52,223</div>
                              <div className="chds-laptop-metric-lbl" style={{ color: '#34d399' }}>+12% Fees</div>
                            </div>
                          </div>
                          <div className="chds-laptop-chart-card">
                            <div style={{ fontSize: 9, color: '#9ca3af', marginBottom: 4 }}>Attendance Overview</div>
                            <svg viewBox="0 0 240 45" width="100%" height="45" fill="none">
                              <defs>
                                <linearGradient id="ccGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
                                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                                </linearGradient>
                              </defs>
                              <path d="M 0 35 Q 40 28, 80 18 T 160 22 T 240 8 L 240 45 L 0 45 Z" fill="url(#ccGrad)" />
                              <path d="M 0 35 Q 40 28, 80 18 T 160 22 T 240 8" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="chds-laptop-base" />
                </div>
              </div>

              {/* ClassControl Feature Highlights */}
              <div className="chds-feature-list">
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><Users size={13} /></div>
                  <span>Student Management</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><CalendarCheck size={13} /></div>
                  <span>Attendance Tracking</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><CreditCard size={13} /></div>
                  <span>Fee Management</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><BarChart2 size={13} /></div>
                  <span>Batch Scheduling</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><TrendingUp size={13} /></div>
                  <span>Reports & Analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CARD 2: Nexamify (Row 2, Left Dark Panel) ── */}
        <div className="chds-product-card chds-product-card--dark">
          <div className="chds-product-card__info">
            <div>
              <div className="chds-product-card__header">
                <div className="chds-product-card__icon-box" style={{ background: '#ffffff', padding: 4 }}>
                  <img
                    src="/products/Nexamify.svg"
                    alt="Nexamify Logo"
                    className="chds-product-card__icon-img"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="chds-product-card__title">Nexamify</h3>
                </div>
              </div>
              <p className="chds-product-card__desc">
                CBT-based exam platform for NEET, JEE & competitive exam aspirants. Practice with real exam simulations and track your performance.
              </p>
            </div>

            <a
              href="https://nexamify.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="chds-product-card__btn"
              id="product-btn-nexamify"
            >
              <span>View Product</span>
              <span className="chds-product-card__btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="chds-product-card__visual">
            <div className="chds-nexamify-visual">
              {/* Phone 1: Test Interface */}
              <div className="chds-phone-mockup chds-phone-mockup--left">
                <div className="chds-phone-screen">
                  <div className="chds-phone-island" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 8.5, color: '#9ca3af' }}>NEET Mock Test</span>
                    <span style={{ background: '#27272a', padding: '2px 5px', borderRadius: 4, fontSize: 8, color: '#38bdf8' }}>
                      00:59:42
                    </span>
                  </div>
                  <div style={{ fontSize: 9, fontWeight: 600, color: '#f4f4f5', margin: '4px 0' }}>
                    Q 14. Which law states that...?
                  </div>
                  {/* Dot Grid of Question status */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, marginTop: 4 }}>
                    {[...Array(15)].map((_, i) => {
                      const bg = i < 7 ? '#22c55e' : i === 7 ? '#a855f7' : '#3f3f46'
                      return (
                        <div
                          key={i}
                          style={{
                            height: 14,
                            borderRadius: 3,
                            background: bg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 7.5,
                            fontWeight: 600,
                            color: '#ffffff'
                          }}
                        >
                          {i + 1}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Phone 2: Performance Score Gauge */}
              <div className="chds-phone-mockup chds-phone-mockup--right">
                <div className="chds-phone-screen" style={{ textAlign: 'center' }}>
                  <div className="chds-phone-island" />
                  <span style={{ fontSize: 8.5, color: '#9ca3af' }}>Performance</span>
                  <div style={{ margin: '6px auto', position: 'relative', width: 68, height: 68 }}>
                    <svg viewBox="0 0 36 36" width="68" height="68">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#27272a"
                        strokeWidth="3.2"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="url(#nexamifyRing)"
                        strokeDasharray="92, 100"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="nexamifyRing" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#818cf8" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#ffffff', lineHeight: 1 }}>720</span>
                      <span style={{ fontSize: 7, color: '#9ca3af' }}>/ 720</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'left', padding: '0 4px', fontSize: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#9ca3af', marginBottom: 2 }}>
                      <span>Physics</span><span>180/180</span>
                    </div>
                    <div style={{ height: 3, background: '#38bdf8', borderRadius: 2, marginBottom: 5 }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#9ca3af', marginBottom: 2 }}>
                      <span>Chemistry</span><span>178/180</span>
                    </div>
                    <div style={{ height: 3, background: '#818cf8', borderRadius: 2 }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CARD 3: Outvia (Row 2, Right Light Panel) ── */}
        <div className="chds-product-card chds-product-card--light">
          <div className="chds-product-card__info">
            <div>
              <div className="chds-product-card__header">
                <div className="chds-product-card__icon-box" style={{ background: '#078146' }}>
                  <img
                    src="/products/Outvia Logo square.svg"
                    alt="Outvia Logo"
                    className="chds-product-card__icon-img"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="chds-product-card__title">Outvia</h3>
                </div>
              </div>
              <p className="chds-product-card__desc">
                WhatsApp automation for businesses. Automate replies, send broadcasts and manage customer conversations with ease.
              </p>
            </div>

            <a
              href="https://outvia.tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="chds-product-card__btn"
              id="product-btn-outvia"
            >
              <span>View Product</span>
              <span className="chds-product-card__btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="chds-product-card__visual">
            <div className="chds-outvia-visual">
              {/* WhatsApp Smartphone Mockup */}
              <div className="chds-outvia-phone">
                <div className="chds-outvia-screen">
                  <div className="chds-phone-island" style={{ height: 8 }} />
                  <div className="chds-wa-header">
                    <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#25d366' }} />
                    <span>Customer Support</span>
                  </div>
                  <div className="chds-wa-bubble chds-wa-bubble--user">
                    Hi! I'd like to know more about your services
                  </div>
                  <div className="chds-wa-bubble chds-wa-bubble--bot">
                    Sure! Here are our services. Which one are you interested in?
                    <div className="chds-wa-action-pills">
                      <div className="chds-wa-pill">Our Products</div>
                      <div className="chds-wa-pill">Pricing</div>
                      <div className="chds-wa-pill">Talk to Team</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Branching feature badges with connecting tree */}
              <div className="chds-outvia-branches">
                <div className="chds-wa-floating-badge">
                  <MessageSquare size={16} />
                </div>
                <div className="chds-branch-badge">
                  <MessageSquare size={12} color="#078146" />
                  <span>Auto Replies</span>
                </div>
                <div className="chds-branch-badge">
                  <Send size={12} color="#078146" />
                  <span>Send Broadcasts</span>
                </div>
                <div className="chds-branch-badge">
                  <FileText size={12} color="#078146" />
                  <span>Manage Queries</span>
                </div>
                <div className="chds-branch-badge">
                  <Headphones size={12} color="#078146" />
                  <span>Customer Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CARD 4: Cafe QR (Row 3, Left Light Panel) ── */}
        <div className="chds-product-card chds-product-card--light">
          <div className="chds-product-card__info">
            <div>
              <div className="chds-product-card__header">
                <div className="chds-product-card__icon-box" style={{ background: '#f59e0b' }}>
                  <img
                    src="/products/CafeQr logo square.svg"
                    alt="Cafe QR Logo"
                    className="chds-product-card__icon-img"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="chds-product-card__title">Cafe QR</h3>
                </div>
              </div>
              <p className="chds-product-card__desc">
                Digital menus and QR-based ordering experiences designed to help cafés and restaurants serve customers more smoothly.
              </p>
            </div>

            <Link
              to="/coming-soon"
              className="chds-product-card__btn"
              id="product-btn-cafeqr"
            >
              <span>Coming Soon</span>
              <span className="chds-product-card__btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="chds-product-card__visual">
            <div className="chds-cafeqr-visual">
              {/* Tablet Mockup with Digital Menu and QR Code */}
              <div className="chds-cafeqr-device">
                <div className="chds-cafeqr-screen">
                  {/* Left: Menu Showcase */}
                  <div className="chds-cafeqr-menu">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="chds-cafeqr-menu-title">Digital Menu</span>
                      <span style={{ fontSize: 8, color: '#a1a1aa' }}>Table #4</span>
                    </div>
                    <div className="chds-cafeqr-items">
                      <div className="chds-cafeqr-item-card">
                        <div className="chds-cafeqr-item-img">🍔</div>
                        <div style={{ fontSize: 8, fontWeight: 600, color: '#f4f4f5' }}>Artisan Burger</div>
                        <div style={{ fontSize: 7.5, color: '#f59e0b' }}>₹240</div>
                      </div>
                      <div className="chds-cafeqr-item-card">
                        <div className="chds-cafeqr-item-img">🥗</div>
                        <div style={{ fontSize: 8, fontWeight: 600, color: '#f4f4f5' }}>Fresh Bowl</div>
                        <div style={{ fontSize: 7.5, color: '#f59e0b' }}>₹190</div>
                      </div>
                      <div className="chds-cafeqr-item-card">
                        <div className="chds-cafeqr-item-img">☕</div>
                        <div style={{ fontSize: 8, fontWeight: 600, color: '#f4f4f5' }}>Espresso</div>
                        <div style={{ fontSize: 7.5, color: '#f59e0b' }}>₹120</div>
                      </div>
                      <div className="chds-cafeqr-item-card">
                        <div className="chds-cafeqr-item-img">🍰</div>
                        <div style={{ fontSize: 8, fontWeight: 600, color: '#f4f4f5' }}>Cheesecake</div>
                        <div style={{ fontSize: 7.5, color: '#f59e0b' }}>₹160</div>
                      </div>
                    </div>
                  </div>

                  {/* Right: QR Code & Ordering Panel */}
                  <div className="chds-cafeqr-qr-panel">
                    <div className="chds-cafeqr-code-box">
                      <QrCode size={48} color="#18181b" />
                    </div>
                    <span style={{ fontSize: 8.5, fontWeight: 600, color: '#18181b', textAlign: 'center', lineHeight: 1.2 }}>
                      Scan, Order & Pay
                    </span>
                    <span style={{ fontSize: 7.5, color: '#71717a', textAlign: 'center' }}>
                      No app download needed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CARD 5: Custom Solutions (Row 3, Right Dark Panel) ── */}
        <div className="chds-product-card chds-product-card--dark">
          <div className="chds-product-card__info">
            <div>
              <div className="chds-product-card__header">
                <div className="chds-product-card__icon-box chds-product-card__icon-box--custom">
                  <LayoutGrid size={22} />
                </div>
                <div>
                  <h3 className="chds-product-card__title">Custom Solutions</h3>
                </div>
              </div>
              <p className="chds-product-card__desc">
                Looking for something unique? We build tailored software systems designed around your exact business needs.
              </p>
            </div>

            <a
              href="/#contact"
              data-open-contact="true"
              className="chds-product-card__btn cursor-pointer"
              id="product-btn-custom-solutions"
            >
              <span>Discuss a Project</span>
              <span className="chds-product-card__btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="chds-product-card__visual">
            <div className="chds-custom-visual">
              {/* 3D Glass Connected Cubes Visual */}
              <div className="chds-cubes-canvas">
                <svg
                  className="chds-glass-cubes-svg"
                  viewBox="0 0 240 220"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="cubeFaceTop" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
                    </linearGradient>
                    <linearGradient id="cubeFaceLeft" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
                    </linearGradient>
                    <linearGradient id="cubeFaceRight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0.5" />
                    </linearGradient>
                    <filter id="cubeGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#ffffff" floodOpacity="0.15" />
                    </filter>
                  </defs>

                  {/* Cube 1 (Back Left) */}
                  <g opacity="0.65" transform="translate(10, 20)">
                    {/* Top */}
                    <polygon points="50,15 90,35 50,55 10,35" fill="url(#cubeFaceTop)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
                    {/* Left */}
                    <polygon points="10,35 50,55 50,105 10,85" fill="url(#cubeFaceLeft)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                    {/* Right */}
                    <polygon points="50,55 90,35 90,85 50,105" fill="url(#cubeFaceRight)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
                  </g>

                  {/* Cube 2 (Back Right, Translucent Glass) */}
                  <g opacity="0.75" transform="translate(120, 10)">
                    {/* Top */}
                    <polygon points="50,15 90,35 50,55 10,35" fill="url(#cubeFaceTop)" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" />
                    {/* Left */}
                    <polygon points="10,35 50,55 50,105 10,85" fill="url(#cubeFaceLeft)" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />
                    {/* Right */}
                    <polygon points="50,55 90,35 90,85 50,105" fill="url(#cubeFaceRight)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                  </g>

                  {/* Cube 3 (Center Foreground - Hero Solid/Glass) */}
                  <g filter="url(#cubeGlow)" transform="translate(65, 75)">
                    {/* Top face */}
                    <polygon points="55,10 100,35 55,60 10,35" fill="url(#cubeFaceTop)" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
                    {/* Left face */}
                    <polygon points="10,35 55,60 55,115 10,90" fill="url(#cubeFaceLeft)" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
                    {/* Right face */}
                    <polygon points="55,60 100,35 100,90 55,115" fill="url(#cubeFaceRight)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                    {/* Core node */}
                    <circle cx="55" cy="60" r="3" fill="#ffffff" />
                  </g>

                  {/* Connecting optic laser lines */}
                  <line x1="60" y1="55" x2="120" y2="110" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
                  <line x1="170" y1="65" x2="120" y2="110" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
                </svg>
              </div>

              {/* Feature List */}
              <div className="chds-feature-list">
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><Globe size={13} /></div>
                  <span>Web Applications</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><Cpu size={13} /></div>
                  <span>Automation Systems</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><Layers size={13} /></div>
                  <span>Internal Tools</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><Network size={13} /></div>
                  <span>API Integrations</span>
                </div>
                <div className="chds-feature-item">
                  <div className="chds-feature-icon"><TrendingUp size={13} /></div>
                  <span>Scalable Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
