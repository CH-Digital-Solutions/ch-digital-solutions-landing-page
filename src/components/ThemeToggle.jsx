import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr) return attr
  const stored = localStorage.getItem('theme')
  if (stored) return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function ThemeToggle({ inline = false }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#050505' : '#fafaf8')
    }

    // Notify any components listening for theme updates
    window.dispatchEvent(new CustomEvent('chds-theme-change', { detail: { theme } }))
  }, [theme])

  // Keep every toggle instance in sync (desktop and mobile headers each render one)
  useEffect(() => {
    const handleChange = (e) => setTheme(e.detail.theme)
    window.addEventListener('chds-theme-change', handleChange)
    return () => window.removeEventListener('chds-theme-change', handleChange)
  }, [])

  // Listen for storage changes from other tabs or components
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'theme' && e.newValue) {
        setTheme(e.newValue)
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggle = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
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
