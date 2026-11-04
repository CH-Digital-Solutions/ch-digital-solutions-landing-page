import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Youtube, ChevronRight } from 'lucide-react'

const DARK_LOGO = '/ch_logo_d.webp'
const LIGHT_LOGO = '/CH black color logo with transparent background.svg'

function getTheme() {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-theme') || 'light'
  }
  return 'light'
}

export default function Footer() {
  const [theme, setTheme] = useState(getTheme)

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(getTheme()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  const logoSrc = theme === 'dark' ? DARK_LOGO : LIGHT_LOGO

  return (
    <footer className="w-full bg-[var(--bg-primary)] px-4 sm:px-6 lg:px-8 py-8 md:py-12 transition-colors">
      <div className="max-w-6xl mx-auto bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 lg:px-10 lg:py-7 transition-colors">

        {/* ══════════════════════════════════════════════════════════
            DESKTOP VIEW (matches desktop photo)
            ══════════════════════════════════════════════════════════ */}
        <div className="hidden md:block">
          {/* Top Row: Brand | Links | Socials */}
          <div className="flex items-center justify-between gap-6">
            
            {/* Brand Mark */}
            <Link to="/" className="inline-flex items-center gap-3 shrink-0 group">
              <img
                loading="lazy"
                src={logoSrc}
                width="36"
                height="36"
                className="w-9 h-9 object-contain transition-opacity duration-200"
                alt="CH Digital Solutions Logo"
              />
              <div className="h-7 w-[1px] bg-[var(--border-color)]" />
              <div className="flex flex-col leading-none">
                <span className="text-[17px] font-semibold jakarta text-[var(--text-primary)]">CH Digital</span>
                <span className="text-xs font-light text-[var(--text-secondary)] mt-0.5">Solutions</span>
              </div>
            </Link>

            {/* Center Navigation Links */}
            <nav className="flex items-center gap-7 lg:gap-9 text-sm font-medium inter text-[var(--text-secondary)]" aria-label="Footer Navigation">
              <a href="/#home" className="hover:text-[var(--text-primary)] transition-colors">Home</a>
              <a href="/#services" className="hover:text-[var(--text-primary)] transition-colors">Services</a>
              <a href="/#work" className="hover:text-[var(--text-primary)] transition-colors">Our Work</a>
              
              {/* Blogs Pill Button */}
              <Link
                to="/blog"
                className="px-4 py-1.5 rounded-full bg-[var(--bg-hover)] border border-[var(--border-color)] text-[var(--text-primary)] font-semibold text-sm hover:border-[var(--border-hover)] transition-all"
              >
                Blogs
              </Link>

              <a href="/#contact" data-open-contact="true" className="hover:text-[var(--text-primary)] transition-colors cursor-pointer">Contact</a>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="h-6 w-[1px] bg-[var(--border-color)] mr-1" />
              
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/ch-digital-solutions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-[var(--bg-hover)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all"
              >
                <span className="font-bold text-xs tracking-tighter">in</span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-[var(--bg-hover)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all"
              >
                <Instagram size={15} />
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-lg bg-[var(--bg-hover)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all"
              >
                <Youtube size={15} />
              </a>
            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-[var(--border-color)] mt-6 pt-5 flex items-center justify-between text-xs text-[var(--text-muted)] font-light inter">
            <p>© {new Date().getFullYear()} CH Digital Solutions. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <Link to="/terms" className="hover:text-[var(--text-primary)] transition-colors">Terms &amp; Conditions</Link>
              <span className="text-[var(--border-color)] select-none">|</span>
              <Link to="/privacy-policy" className="hover:text-[var(--text-primary)] transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════
            MOBILE VIEW (matches mobile photo)
            ══════════════════════════════════════════════════════════ */}
        <div className="block md:hidden">
          {/* Top Brand Mark */}
          <Link to="/" className="inline-flex items-center gap-3 group mb-5">
            <img
              loading="lazy"
              src={logoSrc}
              width="36"
              height="36"
              className="w-9 h-9 object-contain transition-opacity duration-200"
              alt="CH Digital Solutions Logo"
            />
            <div className="h-7 w-[1px] bg-[var(--border-color)]" />
            <div className="flex flex-col leading-none">
              <span className="text-[17px] font-semibold jakarta text-[var(--text-primary)]">CH Digital</span>
              <span className="text-xs font-light text-[var(--text-secondary)] mt-0.5">Solutions</span>
            </div>
          </Link>

          {/* Navigation Stack */}
          <nav className="flex flex-col gap-3 my-4 text-sm font-medium inter text-[var(--text-primary)]" aria-label="Mobile Footer Navigation">
            <a href="/#home" className="py-1 hover:text-[var(--text-secondary)] transition-colors">Home</a>
            <a href="/#services" className="py-1 hover:text-[var(--text-secondary)] transition-colors">Services</a>
            <a href="/#work" className="py-1 hover:text-[var(--text-secondary)] transition-colors">Our Work</a>
            
            {/* Mobile Blogs Pill with Chevron */}
            <Link
              to="/blog"
              className="flex items-center justify-between w-full px-4 py-2.5 rounded-full bg-[var(--bg-hover)] border border-[var(--border-color)] text-[var(--text-primary)] font-semibold text-sm my-0.5 transition-all"
            >
              <span>Blogs</span>
              <ChevronRight size={16} className="text-[var(--text-muted)]" />
            </Link>

            <a href="/#contact" data-open-contact="true" className="py-1 hover:text-[var(--text-secondary)] transition-colors cursor-pointer">Contact</a>
          </nav>

          {/* Divider */}
          <div className="border-t border-[var(--border-color)] my-5" />

          {/* Centered Social Icons */}
          <div className="flex items-center justify-center gap-3 mb-5">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/ch-digital-solutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg bg-[var(--bg-hover)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all"
            >
              <span className="font-bold text-xs tracking-tighter">in</span>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-lg bg-[var(--bg-hover)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all"
            >
              <Instagram size={16} />
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 rounded-lg bg-[var(--bg-hover)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all"
            >
              <Youtube size={16} />
            </a>
          </div>

          {/* Copyright & Legal links */}
          <div className="flex flex-col items-center gap-1.5 text-xs text-[var(--text-muted)] font-light inter text-center">
            <p>© {new Date().getFullYear()} CH Digital Solutions. All rights reserved.</p>
            <div className="flex items-center gap-2 mt-0.5">
              <Link to="/terms" className="hover:text-[var(--text-primary)] transition-colors">Terms &amp; Conditions</Link>
              <span className="text-[var(--border-color)] select-none">|</span>
              <Link to="/privacy-policy" className="hover:text-[var(--text-primary)] transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  )
}
