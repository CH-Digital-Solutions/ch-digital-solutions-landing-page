import { Link } from 'react-router-dom'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import BackLink from '../components/BackLink'
import { projects } from '../data/projectData'

// Company-level facts only (owner-confirmed). Team names are intentionally not published.
const FACTS = [
  ['Company', 'CH Digital Solutions'],
  ['Registration', 'Udyam-registered MSME (India)'],
  ['Founded', '15 October 2025'],
  ['Office', 'Modern Enclave, Shree Sai CHS, 25 Gell Street, New Police Line, Agripada, Mumbai, Maharashtra 400011'],
  ['Hours', 'Monday to Saturday, 24 hours · Closed on Sunday'],
  ['Phone', '+91 90228 63917 · +91 93131 08560'],
  ['Email', 'chdigitalsolutions2025@gmail.com'],
]

const PRODUCTS = [
  { name: 'ClassControl', href: 'https://classcontrol.online/', text: 'Management software for coaching institutes: students, batches, attendance, fees and enquiries in one place.' },
  { name: 'Outvia', href: 'https://outvia.tech/', text: 'WhatsApp for teams: shared inbox, chatbots, broadcast campaigns, billing and API access.' },
  { name: 'Nexamify', href: 'https://nexamify.onrender.com/', text: 'CBT-style practice tests for NEET, JEE and competitive exams, with performance reports.' },
]

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About CH Digital Solutions',
  url: 'https://chdigitalsolutions.in/about',
  mainEntity: { '@id': 'https://chdigitalsolutions.in/#organization' },
}

const card = 'bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl'

export default function About() {
  return (
    <>
      <SEO
        title="About CH Digital Solutions | Software Company in Agripada, Mumbai"
        description="CH Digital Solutions is a Udyam-registered software company in Agripada, Mumbai, founded in 2025. We build websites, custom software and ERPs, and run ClassControl, Outvia and Nexamify."
        canonicalPath="/about"
        schema={aboutSchema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen">
        <Navbar />
        <div className="max-w-5xl mx-auto px-6 pt-40 pb-24">
          <BackLink />

          <h1 className="text-4xl sm:text-5xl font-semibold mb-6">About CH Digital Solutions</h1>

          <p className="text-lg text-[var(--text-secondary)] mb-6">
            CH Digital Solutions is a software company in Agripada, Mumbai. We build websites, custom
            software, ERP systems, mobile apps and WhatsApp automation for small businesses, coaching
            institutes, schools and growing brands.
          </p>
          <p className="text-lg text-[var(--text-secondary)] mb-12">
            Since we started in October 2025 we have delivered {projects.length} client projects, from
            e-commerce stores to coaching management systems and retail ERPs, and we build and run our
            own software products.
          </p>

          <h2 className="text-3xl font-semibold mb-6">Company details</h2>
          <dl className={`${card} divide-y divide-[var(--border-color)] mb-12`}>
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid gap-1 p-4 sm:grid-cols-[180px_1fr]">
                <dt className="font-medium">{k}</dt>
                <dd className="text-[var(--text-secondary)]">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="text-3xl font-semibold mb-6">Our products</h2>
          <div className="grid gap-4 sm:grid-cols-3 mb-12">
            {PRODUCTS.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener" className={`${card} p-5 hover:border-[var(--border-hover)] transition-colors`}>
                <h3 className="text-lg font-semibold mb-2">{p.name}</h3>
                <p className="text-sm text-[var(--text-muted)]">{p.text}</p>
              </a>
            ))}
          </div>

          <h2 className="text-3xl font-semibold mb-6">How we work</h2>
          <ol className="space-y-3 text-[var(--text-secondary)] list-decimal pl-5 mb-12">
            <li><strong>Requirement call.</strong> We understand your business and what the software must do.</li>
            <li><strong>Fixed quote and timeline.</strong> You know the price before work starts. See our <Link to="/website-development-cost-mumbai" className="underline underline-offset-4">pricing</Link>.</li>
            <li><strong>Build and review.</strong> You see progress and give feedback at each milestone.</li>
            <li><strong>Launch and support.</strong> We deploy, train your team and offer maintenance if you need it.</li>
          </ol>

          <h2 className="text-3xl font-semibold mb-6">Our work</h2>
          <p className="text-[var(--text-secondary)] mb-12">
            Read the <Link to="/projects" className="underline underline-offset-4">case studies</Link> for
            what we built, the problems they solved and how long each project took.
          </p>

          <div className={`${card} p-8 text-center`}>
            <h2 className="text-2xl font-semibold mb-4">Talk to us</h2>
            <p className="text-[var(--text-muted)] mb-6">Call, WhatsApp or email us, or visit our office in Agripada.</p>
            <Link
              to="/#contact"
              className="bg-[var(--cta-bg)] text-[var(--cta-text)] px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base inline-flex items-center justify-center hover:bg-[var(--cta-hover)] transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}
