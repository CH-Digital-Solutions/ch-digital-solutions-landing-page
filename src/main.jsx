import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'

// Prerendered pages ship their head tags as static HTML for crawlers. React
// renders its own copy on load, so drop the static ones first (see prerender.js).
document.querySelectorAll('[data-prerender]').forEach((el) => el.remove())

// GA4 lead tracking: any click on a call, WhatsApp or email link anywhere on
// the site is sent as a generate_lead event (the enquiry form sends its own).
document.addEventListener('click', (e) => {
  const link = e.target.closest?.('a[href]')
  if (!link || !window.gtag) return
  const href = link.getAttribute('href')
  const method = href.startsWith('tel:') ? 'phone'
    : href.startsWith('mailto:') ? 'email'
    : /wa\.me|api\.whatsapp\.com/.test(href) ? 'whatsapp'
    : null
  if (method) window.gtag('event', 'generate_lead', { method, page: window.location.pathname })
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
)

