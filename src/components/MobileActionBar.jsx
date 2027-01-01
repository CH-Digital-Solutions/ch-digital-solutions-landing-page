import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, ArrowRight } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/919022863917?text=' + encodeURIComponent('Hi CH Digital Solutions, I would like to discuss a project.')

// Sticky contact bar shown on phones once the hero CTAs scroll out of view
export default function MobileActionBar() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(() => pathname !== '/')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 64)
      },
      { rootMargin: '-64px 0px 0px 0px', threshold: 0 }
    )

    const watchHero = () => {
      const heroCtas = document.getElementById('hero-ctas')
      if (heroCtas) observer.observe(heroCtas)
      return Boolean(heroCtas)
    }

    // Pages are lazy-loaded, so the hero may not exist yet: wait for it. Pages
    // without hero buttons keep the bar visible.
    let pageLoad
    if (!watchHero()) {
      setVisible(true)
      pageLoad = new MutationObserver(() => {
        if (watchHero()) pageLoad.disconnect()
      })
      pageLoad.observe(document.body, { childList: true, subtree: true })
    }

    return () => {
      observer.disconnect()
      pageLoad?.disconnect()
    }
  }, [pathname])

  return (
    <div
      aria-hidden={!visible}
      className={`mobile-action-bar fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-[var(--nav-border)] bg-[var(--nav-bg)] px-4 pt-2.5 backdrop-blur-md transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--cta2-border)] text-[15px] font-medium text-[var(--text-primary)]"
      >
        <MessageCircle size={18} />
        WhatsApp
      </a>
      <Link
        to="/#contact"
        tabIndex={visible ? 0 : -1}
        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] text-[15px] font-semibold text-[var(--cta-text)]"
      >
        Start a project
        <ArrowRight size={16} />
      </Link>
    </div>
  )
}
