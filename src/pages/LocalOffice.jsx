import { Link } from 'react-router-dom'
import { MapPin, Clock, Phone, MessageCircle, ArrowUpRight } from 'lucide-react'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import BackLink from '../components/BackLink'
import ServiceProof from '../components/ServiceProof'

// The one local page, for the area around the real office. Do not clone it
// for areas where we have no office: that is what the retired doorway pages did.
// Keep every claim here true for this office; don't place a review here unless
// that client is actually from this area.
const PATH = '/software-company-agripada-byculla'
const MAPS = 'https://www.google.com/maps/search/?api=1&query=CH+Digital+Solutions+Agripada+Mumbai'
const MAP_EMBED = 'https://www.google.com/maps?q=CH+Digital+Solutions,+25+Gell+Street,+Agripada,+Mumbai+400011&output=embed'

const WAYS = [
  ['Plan it in person', 'Sit with us, show us how your shop, clinic or institute runs today, and leave with a clear plan and price.'],
  ['Training at your place', 'Once your software is ready, we can come over and show your staff how to use it.'],
  ['Help close by', 'If something needs fixing, we are a short ride away, not a ticket in a queue.'],
]

const SERVICES = [
  ['Websites', 'For shops, clinics, institutes and service businesses.', '/website-development-company-mumbai'],
  ['Online stores', 'Product catalogue, cart and online payments.', '/ecommerce-website-development-mumbai'],
  ['Custom software', 'Dashboards, booking systems and internal tools.', '/custom-software-development-mumbai'],
  ['ERP systems', 'Stock, billing, staff and fees in one place.', '/erp-software-development-mumbai'],
  ['WhatsApp automation', 'Auto-replies, reminders and broadcasts.', '/whatsapp-automation'],
  ['Mobile apps', 'Android and iOS apps for your customers or team.', '/mobile-app-development-mumbai'],
]

const FAQS = [
  ['Can I just walk in?', 'You can, but call or WhatsApp us first so the right person is there to sit with you.'],
  ['Do you only work with businesses nearby?', 'No. We work with businesses all over Mumbai and India. Being close by just makes meetings, training and support easier for businesses around Mumbai Central, Byculla and Nagpada.'],
  ['How much does a website or software cost?', 'A business website is usually ₹10,000 – ₹15,000, and custom software ₹40,000 – ₹60,000. ERPs and apps are priced after we understand what you need.'],
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'CH Digital Solutions office near Mumbai Central and Byculla',
  url: `https://chdigitalsolutions.in${PATH}`,
  about: { '@id': 'https://chdigitalsolutions.in/#organization' },
}

const card = 'rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]'
const eyebrow = 'text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]'
const btn = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors'

export default function LocalOffice() {
  return (
    <>
      <SEO
        title="Software Company near Mumbai Central & Byculla | CH Digital"
        description="Software company in Agripada, a few minutes from Mumbai Central and Byculla. Visit our office to talk about a website, custom software or an ERP."
        canonicalPath={PATH}
        schema={schema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our office', path: PATH },
        ]}
      />
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar />
        <main className="mx-auto max-w-[1152px] px-5 pb-24 pt-36 md:pt-40">
          <BackLink to="/" label="Back to home" />

          {/* Intro + office details */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
            <div>
              <p className={eyebrow}>Our office</p>
              <h1 className="mt-3 text-[2.25rem] leading-[1.1] sm:text-5xl">
                Software company near Mumbai Central and Byculla
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                Our office is in Agripada, a few minutes from Mumbai Central, Byculla and Nagpada. If you run
                a business nearby, come over and talk to us face to face about your website or software.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={MAPS} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[var(--cta-bg)] text-[var(--cta-text)] hover:bg-[var(--cta-hover)]`}>
                  <MapPin size={18} /> Get directions
                </a>
                <a href="tel:+919022863917" className={`${btn} border border-[var(--border-hover)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]`}>
                  <Phone size={18} /> Call us
                </a>
              </div>
            </div>

            <div className={`${card} divide-y divide-[var(--border-color)]`}>
              <div className="flex gap-4 p-5 sm:p-6">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]"><MapPin size={19} /></span>
                <address className="not-italic text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span className="block font-semibold text-[var(--text-primary)]">CH Digital Solutions</span>
                  Modern Enclave, Shree Sai Co-operative Housing Society,<br />
                  25, Gell Street, New Police Line, Agripada,<br />
                  Mumbai 400011
                </address>
              </div>
              <div className="flex gap-4 p-5 sm:p-6">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]"><Clock size={19} /></span>
                <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span className="block font-semibold text-[var(--text-primary)]">Monday to Saturday, 24 hours</span>
                  Closed on Sunday
                </p>
              </div>
              <div className="flex gap-4 p-5 sm:p-6">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]"><MessageCircle size={19} /></span>
                <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span className="block font-semibold text-[var(--text-primary)]">Call or WhatsApp before you visit</span>
                  <a href="tel:+919022863917" className="underline underline-offset-4 hover:text-[var(--brand)]">+91 90228 63917</a>
                  {' · '}
                  <a href="https://wa.me/919022863917" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--brand)]">WhatsApp</a>
                </p>
              </div>
            </div>
          </section>

          {/* Map */}
          <section className="mt-14" aria-label="Map">
            <div className={`${card} overflow-hidden`}>
              <iframe
                title="CH Digital Solutions office on Google Maps"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full border-0 md:h-[360px]"
              />
            </div>
          </section>

          {/* Why nearby helps */}
          <section className="mt-24">
            <p className={eyebrow}>Why it helps</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Working with a team down the road</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {WAYS.map(([h, t]) => (
                <div key={h} className={`${card} p-6`}>
                  <h3 className="text-lg font-semibold">{h}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{t}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Services: a plain list, not a wall of cards */}
          <section className="mt-24 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <div>
              <p className={eyebrow}>What we build</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">What we can build for you</h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Websites start at ₹10,000. See the <Link to="/website-development-cost-mumbai" className="underline underline-offset-4">full price list</Link> or read <Link to="/about" className="underline underline-offset-4">about our company</Link>.
              </p>
            </div>
            <ul className="border-t border-[var(--border-hover)]">
              {SERVICES.map(([name, text, to]) => (
                <li key={name}>
                  <Link to={to} className="group flex items-start justify-between gap-4 border-b border-[var(--border-color)] py-5">
                    <span>
                      <span className="block text-lg font-semibold transition-colors group-hover:text-[var(--brand)]">{name}</span>
                      <span className="mt-1 block text-[15px] text-[var(--text-secondary)]">{text}</span>
                    </span>
                    <ArrowUpRight size={20} className="mt-1 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--brand)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <ServiceProof
            slugs={['mindseeds-tutorials']}
            heading="Work for a business nearby"
            intro="MindSeeds Tutorials has branches in Byculla and Nagpada. We built the system they use to run attendance, fees, staff and admissions across branches."
          />

          {/* FAQ */}
          <section className="mt-24">
            <h2 className="text-3xl sm:text-4xl">Questions people ask</h2>
            <div className="mt-6 divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              {FAQS.map(([q, a]) => (
                <div key={q} className="py-5">
                  <h3 className="text-lg font-semibold">{q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{a}</p>
                </div>
              ))}
            </div>
          </section>

          <div className={`${card} mt-16 p-8 text-center sm:p-10`}>
            <h2 className="text-2xl sm:text-3xl">Come and meet us</h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-[var(--text-secondary)]">
              Tell us what you need. We will tell you what to build, how long it takes and what it costs.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="https://wa.me/919022863917" target="_blank" rel="noopener noreferrer" className={`${btn} bg-[var(--cta-bg)] text-[var(--cta-text)] hover:bg-[var(--cta-hover)]`}>
                <MessageCircle size={18} /> WhatsApp us
              </a>
              <a href={MAPS} target="_blank" rel="noopener noreferrer" className={`${btn} border border-[var(--border-hover)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]`}>
                <MapPin size={18} /> Get directions
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
