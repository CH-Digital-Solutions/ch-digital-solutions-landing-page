import { Link } from 'react-router-dom'
import { ChevronDown, MessageCircle, Phone } from 'lucide-react'
import Navbar from '../home/Navbar'
import Footer from '../home/Footer'
import { PHONE_HREF, PHONE_LABEL, whatsapp } from './contact'

// Building blocks shared by the website, software and ERP pages.

export function ServicePage({ children }) {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main className="mx-auto w-full max-w-[1192px] px-5 pt-24 pb-20 md:pt-36 md:pb-28">{children}</main>
      <Footer />
    </div>
  )
}

const primaryBtn =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[15px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]'
const secondaryBtn =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--cta2-border)] px-6 text-[15px] font-semibold text-[var(--cta2-text)] transition-colors hover:border-[var(--cta2-hover-border)]'

export function ServiceHero({ title, children, message, secondary }) {
  return (
    <header>
      <h1 className="max-w-[21ch] text-[2rem] leading-[1.12] tracking-[-0.03em] text-balance sm:max-w-[17ch] sm:text-[3.5rem] sm:leading-[1.05] sm:tracking-[-0.035em] md:max-w-[24ch] lg:text-[4.5rem]">{title}</h1>
      <div className="mt-4 grid gap-6 sm:mt-6 md:mt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <div className="max-w-[56ch] text-base leading-relaxed text-pretty text-[var(--text-secondary)] sm:text-[17px] md:text-xl md:leading-relaxed">{children}</div>
        <div id="hero-ctas" className="grid gap-3 sm:flex sm:flex-wrap">
          <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
            <MessageCircle size={18} aria-hidden="true" /> Get a quote on WhatsApp
          </a>
          <a href={secondary[1]} className={secondaryBtn}>{secondary[0]}</a>
        </div>
      </div>
    </header>
  )
}

// Full-width heading above the content, or heading on the left with `side`.
export function Section({ id, title, intro, side = false, children }) {
  const head = (
    <div className={side ? 'lg:sticky lg:top-28 lg:self-start' : ''}>
      <h2 className="max-w-[20ch] text-[1.875rem] leading-[1.14] tracking-[-0.03em] text-balance sm:text-[2.5rem]">{title}</h2>
      {intro && <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-[var(--text-secondary)]">{intro}</p>}
    </div>
  )
  return (
    <section id={id} className={`mt-24 scroll-mt-24 md:mt-32 ${side ? 'grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20' : ''}`}>
      {head}
      <div className={side ? '' : 'mt-8 md:mt-12'}>{children}</div>
    </section>
  )
}

const rows = 'divide-y divide-[var(--border-medium)] border-y border-[var(--border-medium)]'

// rows: [name, who it is for, price, time]
export function PriceRows({ items }) {
  return (
    <ul className={rows}>
      {items.map(([name, text, price, time]) => (
        <li key={name} className="grid gap-x-10 gap-y-2 py-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)_9rem] md:items-baseline md:py-7">
          <div>
            <h3 className="text-xl">{name}</h3>
            <p className="mt-1 max-w-[46ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">{text}</p>
          </div>
          <p className="text-2xl font-semibold tracking-[-0.02em] tabular-nums md:text-[1.75rem]">{price}</p>
          <p className="text-[15px] text-[var(--text-secondary)] md:text-right">{time}</p>
        </li>
      ))}
    </ul>
  )
}

// items: [term, description (string or node)]
export function DetailRows({ items }) {
  return (
    <dl className={rows}>
      {items.map(([term, text]) => (
        <div key={term} className="grid gap-x-10 gap-y-1.5 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:py-6">
          <dt className="text-lg leading-snug font-semibold">{term}</dt>
          <dd className="text-[16px] leading-relaxed text-[var(--text-secondary)]">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Steps({ items }) {
  return (
    <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([name, text], i) => (
        <li key={name} className="border-t-2 border-[var(--text-primary)] pt-4">
          <h3 className="text-xl">{i + 1}. {name}</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[var(--text-secondary)]">{text}</p>
        </li>
      ))}
    </ol>
  )
}

// items: [question, why it matters, our answer]
export function BuyerQuestions({ items }) {
  return (
    <div className={rows}>
      {items.map(([q, why, answer]) => (
        <div key={q} className="grid gap-x-16 gap-y-3 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:py-10">
          <h3 className="max-w-[24ch] text-[1.375rem] leading-snug text-balance md:text-[1.625rem]">{q}</h3>
          <div className="max-w-[62ch] space-y-3 text-[17px] leading-relaxed">
            <p className="text-[var(--text-secondary)]">{why}</p>
            <p><strong className="font-semibold">Our answer:</strong> {answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// items: { quote, by, color, ink }. Each panel uses the client's own brand colour.
export function Quotes({ items }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      {items.map(({ quote, by, color, ink }) => (
        <figure key={by} className="flex flex-col justify-between gap-8 rounded-[20px] p-7 md:p-10" style={{ backgroundColor: color, color: ink }}>
          <blockquote className="text-xl leading-relaxed text-pretty md:text-[1.375rem] md:leading-relaxed">“{quote}”</blockquote>
          <figcaption className="text-[15px] leading-relaxed font-medium">{by}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Faq({ items }) {
  return (
    <div className={rows}>
      {items.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg leading-snug">{q}</h3>
            <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-[var(--text-secondary)] transition-transform group-open:rotate-180" />
          </summary>
          <p className="max-w-[64ch] pr-8 pb-6 text-[16px] leading-relaxed text-[var(--text-secondary)]">{a}</p>
        </details>
      ))}
    </div>
  )
}

export function ClosingCta({ title, text, message }) {
  return (
    <section className="mt-24 rounded-[20px] bg-[var(--bg-secondary)] px-6 py-12 md:mt-32 md:px-14 md:py-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <h2 className="max-w-[18ch] text-[2rem] leading-[1.1] tracking-[-0.03em] text-balance sm:text-[2.75rem]">{title}</h2>
          <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[var(--text-secondary)]">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsapp(message)} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
              <MessageCircle size={18} aria-hidden="true" /> Get a quote on WhatsApp
            </a>
            <a href={PHONE_HREF} className={secondaryBtn}>
              <Phone size={17} aria-hidden="true" /> Call {PHONE_LABEL}
            </a>
          </div>
        </div>
        <address className="text-[16px] leading-relaxed text-[var(--text-secondary)] not-italic">
          <strong className="block font-semibold text-[var(--text-primary)]">Or come and sit with us</strong>
          25 Gell Street, New Police Line, Agripada, Mumbai 400011. Open Monday to Saturday.
          <Link to="/software-company-agripada-byculla" className="mt-1 flex min-h-11 items-center font-semibold text-[var(--text-primary)] underline underline-offset-4">
            Our office near Mumbai Central and Byculla
          </Link>
        </address>
      </div>
    </section>
  )
}

export function TextLink({ to, children }) {
  return <Link to={to} className="font-medium text-[var(--text-primary)] underline underline-offset-4">{children}</Link>
}
