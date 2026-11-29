import { useState, useEffect } from 'react'
import { flushSync } from 'react-dom'
import { Sun, Moon } from 'lucide-react'

const THEME_STORAGE_KEY = 'chds-theme'

const LOGO_ASSETS = [
  '/ch_logo_d.webp',
  '/CH black color logo with transparent background.svg',
]

let activeViewTransition = null
let fallbackTimer = null

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'dark' || attr === 'light') return attr
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  return stored === 'dark' ? 'dark' : 'light'
}

function applyThemeToDocument(next) {
  document.documentElement.setAttribute('data-theme', next)
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', next === 'dark' ? '#141312' : '#f7f6f3')
  }
  window.dispatchEvent(new CustomEvent('chds-theme-change', { detail: { theme: next } }))
}

export default function ThemeToggle({ inline = false }) {
  const [theme, setTheme] = useState(getInitialTheme)

  // Preload alternate logo once so toggling themes never stalls on image decode
  useEffect(() => {
    LOGO_ASSETS.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  // Keep every toggle instance in sync (desktop and mobile headers each render one)
  useEffect(() => {
    const handleChange = (e) => setTheme(e.detail.theme)
    window.addEventListener('chds-theme-change', handleChange)
    return () => window.removeEventListener('chds-theme-change', handleChange)
  }, [])

  // Listen for storage changes from other tabs
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === 'dark' || e.newValue === 'light')) {
        applyThemeToDocument(e.newValue)
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const root = document.documentElement

    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion) {
      if (activeViewTransition) {
        activeViewTransition.skipTransition()
      }
      root.classList.add('theme-vt')
      const vt = document.startViewTransition(() => {
        flushSync(() => {
          applyThemeToDocument(next)
        })
      })
      activeViewTransition = vt
      vt.finished.finally(() => {
        if (activeViewTransition === vt) {
          activeViewTransition = null
          root.classList.remove('theme-vt')
        }
      })
      return
    }

    if (!prefersReducedMotion) {
      clearTimeout(fallbackTimer)
      root.classList.add('theme-transition')
      fallbackTimer = setTimeout(() => {
        root.classList.remove('theme-transition')
      }, 360)
    }

    applyThemeToDocument(next)
  }

  const iconSize = inline ? 'w-[17px] h-[17px]' : 'w-[20px] h-[20px]'
  const strokeW  = inline ? 1.6 : 1.5

  return (
    <button
      onClick={toggle}
      type="button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className={inline ? 'theme-toggle-inline' : 'theme-toggle-btn'}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun className={iconSize} strokeWidth={strokeW} />
      ) : (
        <Moon className={iconSize} strokeWidth={strokeW} />
      )}
    </button>
  )
}
