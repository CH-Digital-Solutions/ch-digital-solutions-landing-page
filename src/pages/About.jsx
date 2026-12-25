import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import BackLink from '../components/BackLink'
import { projects } from '../data/projectData'

// Company-level facts only (owner-confirmed). Team names are intentionally not published.
const FACTS = [
  ['Founded', 'October 2025'],
  ['Office', 'Modern Enclave, Shree Sai CHS, 25 Gell Street, New Police Line, Agripada, Mumbai 400011'],
  ['Hours', 'Monday to Saturday, 24 hours · Closed on Sunday'],
  ['Phone', '+91 90228 63917 · +91 93131 08560'],
  ['Email', 'chdigitalsolutions2025@gmail.com'],
]

const PRODUCTS = [
  { name: 'ClassControl', href: 'https://classcontrol.online/', text: 'Management software for coaching institutes: students, batches, attendance, fees and enquiries in one place.' },
  { name: 'Outvia', href: 'https://outvia.tech/', text: 'WhatsApp for teams: shared inbox, chatbots, broadcast campaigns, billing and API access.' },
  { name: 'Nexamify', href: 'https://nexamify.onrender.com/', text: 'CBT-style practice tests for NEET, JEE and competitive exams, with performance reports.' },
]

const STEPS = [
  ['Requirement call', 'We understand your business and what the software has to do.'],
  ['Fixed quote', 'You know the price and timeline before any work starts.'],
  ['Build and review', 'You see progress and give feedback at every milestone.'],
  ['Launch and support', 'We go live, train your team and stay around if you need help.'],
]

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About CH Digital Solutions',
  url: 'https://chdigitalsolutions.in/about',
  mainEntity: { '@id': 'https://chdigitalsolutions.in/#organization' },
}

const card = 'rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]'
const eyebrow = 'text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]'

export default function About() {
  return (
    <>
      <SEO
        title="About CH Digital Solutions | Software Company in Mumbai"
        description="CH Digital Solutions is a software and website development company in Mumbai. We build websites, custom software and ERPs, and run our own products, ClassControl and Outvia."
        canonicalPath="/about"
        schema={aboutSchema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar />
        <main className="mx-auto max-w-[1152px] px-5 pb-24 pt-36 md:pt-40">
          <BackLink to="/" label="Back to home" />

          {/* Intro + company details */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
            <div>
              <p className={eyebrow}>About us</p>
              <h1 className="mt-3 text-[2.25rem] leading-[1.1] sm:text-5xl">About CH Digital Solutions</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                We are a software company in Mumbai. We build websites, custom software, ERP systems, mobile
                apps and WhatsApp automation for small businesses, coaching institutes, schools and growing brands.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                Since we started in October 2025 we have delivered {projects.length} client projects, from online
                stores to coaching management systems and retail ERPs. We also build and run our own products.
              </p>
            </div>

            <dl className={`${card} divide-y divide-[var(--border-color)]`}>
              {FACTS.map(([k, v]) => (
                <div key={k} className="grid gap-1 p-5 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-sm font-semibold text-[var(--text-primary)]">{k}</dt>
                  <dd className="break-words text-[15px] text-[var(--text-secondary)]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Products */}
          <section className="mt-24">
            <p className={eyebrow}>Our products</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Software we build and run ourselves</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {PRODUCTS.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noopener"
                  className={`${card} group flex flex-col p-6 transition-colors hover:border-[var(--border-hover)]`}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-lg font-semibold transition-colors group-hover:text-[var(--brand)]">{p.name}</span>
                    <ArrowUpRight size={18} className="text-[var(--text-muted)] transition-colors group-hover:text-[var(--brand)]" />
                  </span>
                  <span className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.text}</span>
                </a>
              ))}
            </div>
          </section>

          {/* How we work */}
          <section className="mt-24">
            <p className={eyebrow}>How we work</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">From first call to launch</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(([h, t], i) => (
                <li key={h} className={`${card} p-6`}>
                  <span className="text-sm font-medium tabular-nums text-[var(--text-muted)]">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 text-lg font-semibold">{h}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{t}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[15px] text-[var(--text-secondary)]">
              See our <Link to="/website-development-cost-mumbai" className="underline underline-offset-4">prices</Link> and the{' '}
              <Link to="/projects" className="underline underline-offset-4">projects we have delivered</Link>.
            </p>
          </section>

          <div className={`${card} mt-16 p-8 text-center sm:p-10`}>
            <h2 className="text-2xl sm:text-3xl">Talk to us</h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-[var(--text-secondary)]">Call, WhatsApp or email us, or visit our office.</p>
            <Link
              to="/#contact"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--cta-bg)] px-8 text-[15px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
            >
              Contact us
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
