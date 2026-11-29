import { MessageCircle, ArrowRight } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/919022863917?text=' + encodeURIComponent('Hi CH Digital Solutions, I would like to discuss a project.')

// Sticky contact bar shown on phones only; hidden from md breakpoint up
export default function MobileActionBar() {
  return (
    <div className="mobile-action-bar fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-[var(--nav-border)] bg-[var(--nav-bg)] px-4 pt-2.5 backdrop-blur-md md:hidden">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--cta2-border)] text-[15px] font-medium text-[var(--text-primary)]"
      >
        <MessageCircle size={18} />
        WhatsApp
      </a>
      <a
        href="/#contact"
        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] text-[15px] font-semibold text-[var(--cta-text)]"
      >
        Start a project
        <ArrowRight size={16} />
      </a>
    </div>
  )
}
