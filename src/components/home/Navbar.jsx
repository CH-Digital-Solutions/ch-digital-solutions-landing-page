import { useState, useEffect, useRef } from 'react'
import { Menu, X, ArrowRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../ThemeToggle'

const DARK_LOGO  = '/ch_logo_d.webp'
const LIGHT_LOGO = '/CH black color logo with transparent background.svg'

const NAV_LINKS = [
  { label: 'Our Work', href: '/#work' },
  { label: 'Products', href: '/#products' },
  { label: 'Services', href: '/#services' },
  { label: 'Blog', to: '/blog' },
]

function getTheme() {
  return document.documentElement.getAttribute('data-theme') || 'light'
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [theme, setTheme] = useState(getTheme)
  const lastScrollY = useRef(0)
  const anchorY = useRef(0)
  const direction = useRef('up')

  // Hide mobile header smoothly on scroll down, reveal on scroll up
  useEffect(() => {
    const startY = Math.max(0, window.scrollY)
    lastScrollY.current = startY
    anchorY.current = startY
    let ticking = false

    const updateOnScroll = () => {
      ticking = false
      if (isMenuOpen) {
        setIsHidden(false)
        return
      }

      const currentY = Math.max(0, window.scrollY)
      const dy = currentY - lastScrollY.current

      if (currentY <= 72) {
        setIsHidden(false)
        lastScrollY.current = currentY
        anchorY.current = currentY
        direction.current = 'up'
        return
      }

      if (dy > 0) {
        if (direction.current !== 'down') {
          direction.current = 'down'
          anchorY.current = lastScrollY.current
        }
        if (currentY - anchorY.current > 12) {
          setIsHidden(true)
        }
      } else if (dy < 0) {
        if (direction.current !== 'up') {
          direction.current = 'up'
          anchorY.current = lastScrollY.current
        }
        if (anchorY.current - currentY > 8) {
          setIsHidden(false)
        }
      }

      lastScrollY.current = currentY
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateOnScroll)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isMenuOpen])

  // React to theme changes made by ThemeToggle (sync event + attribute observer)
  useEffect(() => {
    const onThemeEvent = (e) => setTheme(e.detail.theme)
    window.addEventListener('chds-theme-change', onThemeEvent)
    const observer = new MutationObserver(() => setTheme(getTheme()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => {
      window.removeEventListener('chds-theme-change', onThemeEvent)
      observer.disconnect()
    }
  }, [])

  // Lock page scroll and allow Escape to close while the mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setIsMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isMenuOpen])

  const logoSrc = theme === 'dark' ? DARK_LOGO : LIGHT_LOGO
  const closeMenu = () => setIsMenuOpen(false)
  const hideHeaderMobile = isHidden && !isMenuOpen

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-[var(--nav-bg)] backdrop-blur-md border-b border-[var(--nav-border)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hideHeaderMobile ? '-translate-y-full md:translate-y-0' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-[72px] w-full max-w-[1192px] items-center justify-between px-5">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5" onClick={closeMenu}>
            <img
              src={logoSrc}
              width="40"
              height="40"
              className="w-9 md:w-10"
              alt="CH Digital Solutions logo"
            />
            <div className="flex flex-col leading-none">
              <span className="jakarta text-[19px] md:text-[21px] text-[var(--text-primary)]">CH Digital</span>
              <span className="text-[11px] md:text-xs tracking-[0.08em] text-[var(--text-muted)] mt-0.5">Solutions</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            <div className="flex items-center gap-7 lg:gap-9 text-[15px] text-[var(--nav-link)]">
              {NAV_LINKS.map((item) =>
                item.to ? (
                  <Link key={item.label} to={item.to} className="hover:text-[var(--nav-link-hover)] transition-colors">{item.label}</Link>
                ) : (
                  <a key={item.label} href={item.href} className="hover:text-[var(--nav-link-hover)] transition-colors">{item.label}</a>
                )
              )}
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle inline />
              <a
                href="/#contact"
                className="inline-flex h-10 items-center rounded-lg bg-[var(--cta-bg)] px-5 text-sm font-semibold text-[var(--cta-text)] hover:bg-[var(--cta-hover)] transition-colors"
              >
                Start a project
              </a>
            </div>
          </nav>

          {/* Mobile: theme switch + hamburger */}
          <div className="flex items-center gap-1.5 md:hidden">
            <ThemeToggle inline />
            <button
              type="button"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="-mr-2 p-2 text-[var(--text-primary)]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu: full screen below the header */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col bg-[var(--mobile-menu-bg)] backdrop-blur-md md:hidden"
        >
          <nav className="flex flex-col px-5 pt-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const className = 'jakarta flex items-center justify-between border-b border-[var(--border-color)] py-5 text-[28px] text-[var(--text-primary)]'
              const arrow = <ArrowRight size={20} className="text-[var(--text-muted)]" />
              return item.to ? (
                <Link key={item.label} to={item.to} className={className} onClick={closeMenu}>{item.label}{arrow}</Link>
              ) : (
                <a key={item.label} href={item.href} className={className} onClick={closeMenu}>{item.label}{arrow}</a>
              )
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 px-5 pb-8 pt-6">
            <a
              href="/#contact"
              onClick={closeMenu}
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[var(--cta-bg)] text-base font-semibold text-[var(--cta-text)]"
            >
              Start a project
            </a>
            <a
              href="tel:+919022863917"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[var(--cta2-border)] text-base font-medium text-[var(--text-primary)]"
            >
              <Phone size={17} />
              Call +91 90228 63917
            </a>
          </div>
        </div>
      )}
    </>
  )
}
