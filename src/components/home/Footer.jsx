import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const DARK_LOGO = '/ch_logo_d.webp'
const LIGHT_LOGO = '/CH black color logo with transparent background.svg'

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Website Development', to: '/website-development-company-mumbai' },
      { label: 'Ecommerce Websites', to: '/ecommerce-website-development-mumbai' },
      { label: 'Custom Software', to: '/custom-software-development-mumbai' },
      { label: 'ERP Development', to: '/erp-software-development-mumbai' },
      { label: 'Mobile Apps', to: '/mobile-app-development-mumbai' },
      { label: 'WhatsApp Automation', to: '/whatsapp-automation' },
      { label: 'AI Calling Agent', to: '/ai-calling-agent' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'ClassControl', href: 'https://www.classcontrol.online/' },
      { label: 'Nexamify', href: 'https://nexamify.onrender.com/' },
      { label: 'Outvia', href: 'https://outvia.in/' },
      { label: 'Paper Generator', href: '/#products' },
      { label: 'Paper Checker', href: '/#products' },
    ],
  },
  {
    title: 'Company',
    className: 'hidden sm:block',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Our Work', to: '/projects' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
]

function getTheme() {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-theme') || 'light'
  }
  return 'light'
}

function FooterLink({ link, className }) {
  if (link.to) return <Link to={link.to} className={className}>{link.label}</Link>
  const external = link.href.startsWith('http')
  return (
    <a href={link.href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {link.label}
    </a>
  )
}

export default function Footer() {
  const [theme, setTheme] = useState(getTheme)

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

  const logoSrc = theme === 'dark' ? DARK_LOGO : LIGHT_LOGO
  const linkClass = 'inline-block py-1.5 text-sm md:text-[15px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors'

  return (
    <footer className="w-full border-t border-[var(--footer-border)] bg-[var(--footer-bg)] transition-colors">
      <div className="mx-auto w-full max-w-[1192px] px-5 pt-12 pb-24 md:pt-16 md:pb-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">

          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img loading="lazy" src={logoSrc} width="40" height="40" className="w-9 md:w-10" alt="CH Digital Solutions logo" />
              <div className="flex flex-col leading-none">
                <span className="text-[18px] md:text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">CH Digital</span>
                <span className="mt-0.5 text-[11px] tracking-[0.08em] text-[var(--text-muted)]">Solutions</span>
              </div>
            </Link>
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Software development and UI/UX design company in Mumbai.
            </p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-[var(--text-muted)]">
              Modern Enclave, Shree Sai CHS, 25 Gell Street, New Police Line, Agripada, Mumbai 400011
              <br />
              Mon – Sat, 24 hours · Closed Sunday
            </address>
            <Link to="/software-company-agripada-byculla" className="mt-1 inline-block py-1.5 text-sm text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]">
              Software company near Mumbai Central and Byculla
            </Link>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title} className={col.className}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{col.title}</h3>
                <ul className="mt-2 flex flex-col md:mt-3 md:gap-0.5">
                  {col.links.map((link) => (
                    <li key={link.label}><FooterLink link={link} className={linkClass} /></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--footer-border)] pt-6 text-[13px] text-[var(--text-muted)] md:mt-14 md:flex-row md:items-center md:justify-between md:text-sm">
          <p>© {new Date().getFullYear()} CH Digital Solutions</p>
          <div className="flex flex-wrap gap-x-5">
            <Link to="/about" className="inline-block py-2 hover:text-[var(--text-primary)] transition-colors sm:hidden">About</Link>
            <Link to="/projects" className="inline-block py-2 hover:text-[var(--text-primary)] transition-colors sm:hidden">Our Work</Link>
            <Link to="/blog" className="inline-block py-2 hover:text-[var(--text-primary)] transition-colors sm:hidden">Blog</Link>
            <Link to="/privacy-policy" className="inline-block py-2 hover:text-[var(--text-primary)] transition-colors">Privacy</Link>
            <Link to="/terms" className="inline-block py-2 hover:text-[var(--text-primary)] transition-colors">Terms</Link>
            <a
              href="https://www.linkedin.com/in/ch-digital-solutions/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 hover:text-[var(--text-primary)] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
