import { Link } from 'react-router-dom'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import BackLink from '../components/BackLink'
import ServiceProof from '../components/ServiceProof'
import GoogleReviews from '../components/GoogleReviews'

// The one local page, for the area around the real office. Do not clone it
// for areas where we have no office: that is what the retired doorway pages did.
const PATH = '/software-company-agripada-byculla'
const MAPS = 'https://www.google.com/maps/search/?api=1&query=CH+Digital+Solutions+Agripada+Mumbai'

const SERVICES = [
  ['Business websites', 'From ₹10,000 – ₹15,000, about 4 weeks.', '/website-development-company-mumbai'],
  ['E-commerce stores', 'From ₹3,000 / month, or ₹30,000 for a custom store.', '/ecommerce-website-development-mumbai'],
  ['Custom software', 'Typically ₹40,000 – ₹60,000 for dashboards, booking and internal tools.', '/custom-software-development-mumbai'],
  ['ERP systems', 'Inventory, billing, staff and fees. Quoted on requirements.', '/erp-software-development-mumbai'],
  ['WhatsApp automation', 'Auto-replies, chatbots and broadcasts set up for you.', '/whatsapp-automation'],
  ['Mobile apps', 'Android and iOS apps, quoted on requirements.', '/mobile-app-development-mumbai'],
]

const FAQS = [
  ['Can I meet you at your office?', 'Yes. Our office is at Modern Enclave, Shree Sai CHS, 25 Gell Street, New Police Line, Agripada, Mumbai 400011. We are open Monday to Saturday. Call or WhatsApp first so the right person is there to meet you.'],
  ['Do you only work with businesses in Agripada and Byculla?', 'No. We work with businesses across Mumbai and India. Being close by simply makes in-person meetings, training and support visits easier for businesses in Byculla, Nagpada, Mumbai Central and nearby areas.'],
  ['How much does a website or software project cost?', 'A basic business website costs ₹10,000 – ₹15,000 and custom software typically ₹40,000 – ₹60,000. ERP systems and mobile apps are quoted on requirements. See the full pricing page for details.'],
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'CH Digital Solutions office in Agripada, near Byculla, Mumbai',
  url: `https://chdigitalsolutions.in${PATH}`,
  about: { '@id': 'https://chdigitalsolutions.in/#organization' },
}

const card = 'bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl'

export default function LocalOffice() {
  return (
    <>
      <SEO
        title="Software & Website Company in Agripada, Byculla | CH Digital"
        description="CH Digital Solutions is a software and website development company in Agripada, near Byculla and Mumbai Central. Visit our office at 25 Gell Street, Mon – Sat."
        canonicalPath={PATH}
        schema={schema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Agripada & Byculla office', path: PATH },
        ]}
      />
      <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen">
        <Navbar />
        <div className="max-w-6xl mx-auto px-6 pt-40 pb-24">
          <BackLink />

          <h1 className="text-4xl sm:text-5xl font-semibold mb-6">
            Software and Website Development in Agripada and Byculla, Mumbai
          </h1>

          <div className={`${card} p-6 mb-12`}>
            <p className="text-lg text-[var(--text-secondary)]">
              CH Digital Solutions is based in <strong>Agripada</strong>, a few minutes from Byculla, Nagpada
              and Mumbai Central. Local businesses can meet us in person to plan a website, custom software or
              an ERP, and we can visit you for training and support.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 mb-16">
            <div className={`${card} p-6`}>
              <h2 className="text-2xl font-semibold mb-4">Visit our office</h2>
              <address className="not-italic text-[var(--text-secondary)] leading-relaxed">
                CH Digital Solutions<br />
                Modern Enclave, Shree Sai Co-operative Housing Society<br />
                25, Gell Street, New Police Line, Agripada<br />
                Mumbai, Maharashtra 400011
              </address>
              <p className="mt-4 text-[var(--text-secondary)]">Monday to Saturday · Closed on Sunday</p>
              <p className="mt-2 text-[var(--text-secondary)]">
                <a href="tel:+919022863917" className="underline underline-offset-4">+91 90228 63917</a> ·{' '}
                <a href="https://wa.me/919022863917" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a>
              </p>
              <a href={MAPS} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold underline underline-offset-4">
                Open in Google Maps
              </a>
            </div>
            <div className={`${card} p-6`}>
              <h2 className="text-2xl font-semibold mb-4">Why work with a nearby team</h2>
              <ul className="space-y-3 text-[var(--text-secondary)]">
                <li><strong>Plan face to face.</strong> Walk us through how your shop, clinic or institute works before we build anything.</li>
                <li><strong>Training on site.</strong> We can show your staff how to use a new system at your premises.</li>
                <li><strong>Quick support.</strong> If something needs attention, we are close by.</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-semibold mb-6">What we build</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(([name, text, to]) => (
              <Link key={name} to={to} className={`${card} p-5 hover:border-[var(--border-hover)] transition-colors`}>
                <h3 className="font-semibold mb-2">{name}</h3>
                <p className="text-sm text-[var(--text-muted)]">{text}</p>
              </Link>
            ))}
          </div>

          <ServiceProof
            slugs={['mindseeds-tutorials']}
            heading="Built for a nearby institute"
            intro="MindSeeds Tutorials runs branches in Byculla and Nagpada. We built their multi-branch system for attendance, fees, staff and admissions."
          />

          <GoogleReviews ids={['saif', 'meet']} />

          <h2 className="text-3xl font-semibold mt-24 mb-8">Frequently asked questions</h2>
          <div className="space-y-6">
            {FAQS.map(([q, a]) => (
              <div key={q}>
                <h3 className="text-xl font-semibold mb-2">{q}</h3>
                <p className="text-[var(--text-muted)]">{a}</p>
              </div>
            ))}
          </div>

          <div className={`${card} mt-16 p-8 text-center`}>
            <h2 className="text-2xl font-semibold mb-4">Talk to us</h2>
            <p className="text-[var(--text-muted)] mb-6">Call, WhatsApp, or drop by our Agripada office.</p>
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
