import { Link } from 'react-router-dom'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import BackLink from '../components/BackLink'
import ServiceProof from '../components/ServiceProof'
import GoogleReviews from '../components/GoogleReviews'

// Industry landing pages for website development. Each entry is one URL.
// Facts come from the delivered case studies in src/data/projectData.js.
export const INDUSTRY_PAGES = {
  'website-for-coaching-classes': {
    title: 'Website for Coaching Classes in Mumbai | From ₹10,000',
    description: 'Websites for coaching classes and tuition centres: courses and batches, toppers, faculty and demo-class enquiries on WhatsApp. From ₹10,000, delivered in about 4 weeks.',
    breadcrumb: 'Website for Coaching Classes',
    h1: 'Website for Coaching Classes and Tuition Centres',
    answer: 'A coaching class website with us costs ₹10,000 – ₹15,000 for a standard site and takes about 4 weeks. It shows your courses, batches, results and faculty, and sends demo-class enquiries straight to your WhatsApp.',
    needsHeading: 'What a coaching class website should have',
    needs: [
      ['Courses and batches', 'Every course, standard and board with timings, including separate medium batches (for example Hindi, Urdu or English medium).'],
      ['Toppers and results', 'Board toppers and results with photos. Parents look for proof before they visit.'],
      ['Faculty profiles', 'Who teaches what, with experience, so parents trust the teachers before the first class.'],
      ['Demo class enquiry', 'A one-tap demo booking or enquiry that reaches your admission team on WhatsApp or phone.'],
      ['Events and gallery', 'Classrooms, felicitations and annual events, so the institute feels real and active.'],
      ['Found on Google Maps', 'Correct address, timings and a link to your Google Business Profile, so nearby parents can find you.'],
    ],
    proof: ['muntazar-classes'],
    proofHeading: 'Coaching website we built',
    proofIntro: 'Muntazar Classes in Govandi: 18+ years and 3,000+ alumni, now with a website that shows their toppers, faculty and Hindi and Urdu medium batches.',
    extraProof: {
      slugs: ['mindseeds-tutorials', 'dreamers-classes'],
      heading: 'Systems we built for coaching institutes',
      intro: 'We also build custom software for coaching institutes: attendance, fee instalments, staff and admissions.',
    },
    bridge: {
      heading: 'Also need to manage students, fees and attendance?',
      text: 'A website brings enquiries. To run the institute itself - admissions, batches, attendance, fee instalments and follow-ups - use ClassControl, our coaching institute management software.',
      href: 'https://classcontrol.online/',
      label: 'See ClassControl',
      reviews: ['gaus'],
    },
    faqs: [
      ['How much does a website for a coaching class cost?', 'A standard coaching class website costs ₹10,000 – ₹15,000 with us. Larger sites with many courses, branches or extra features are quoted on requirements. Maintenance is charged separately.'],
      ['How long does it take?', 'About 4 weeks. Muntazar Classes took 4 weeks from start to launch. It goes faster when your course details, topper photos and faculty information are ready.'],
      ['Can parents book a demo class from the website?', 'Yes. Demo and enquiry buttons send the parent straight to your WhatsApp or phone, so your admission team can reply immediately.'],
      ['Do you also build coaching management software?', 'Yes. For attendance, fees and admissions, see ClassControl. We have also built custom systems for MindSeeds Tutorials and Dreamers Classes.'],
    ],
  },
  'school-website-development': {
    title: 'School & Preschool Website Development in Mumbai',
    description: 'Websites for schools, preschools and daycares: programmes, campus gallery, safety details and "book a school visit" for parents. From ₹10,000, delivered in about 4 weeks.',
    breadcrumb: 'School Website Development',
    h1: 'School and Preschool Website Development',
    answer: 'A school or preschool website with us costs ₹10,000 – ₹15,000 for a standard site and takes about 4 weeks. It explains your programmes, shows your campus and lets parents book a school visit without calling first.',
    needsHeading: 'What parents look for on a school website',
    needs: [
      ['Programmes by age', 'Clear pages for Playgroup, Nursery, Jr. KG, Sr. KG or each standard: what children learn and the daily routine.'],
      ['Real campus photos', 'Classrooms, play areas and activities, so parents can see the environment before visiting.'],
      ['Safety and facilities', 'Safety measures, staff and facilities stated clearly. This is what builds confidence for parents of young children.'],
      ['Book a school visit', 'Parents pick a time to visit online instead of calling just to ask basic questions.'],
      ['Admissions information', 'Admission process, documents needed and dates in one place.'],
      ['Location and contact', 'Address, timings, map and WhatsApp, so parents nearby can reach you quickly.'],
    ],
    proof: ['chhota-school'],
    proofHeading: 'School website we built',
    proofIntro: 'Chhota School, a preschool and daycare: age-wise programme guides, a campus gallery and a "Book a School Visit" flow that brought in new families.',
    bridge: null,
    faqs: [
      ['How much does a school website cost?', 'A standard school or preschool website costs ₹10,000 – ₹15,000 with us. Bigger sites with many sections or integrations are quoted on requirements. Maintenance is charged separately.'],
      ['How long does it take to build?', 'About 4 weeks. Chhota School took 4 weeks. Having programme details and campus photos ready makes it faster.'],
      ['Can parents book a school visit online?', 'Yes. The site can include a visit-booking flow so parents choose a time, and your staff get the request directly.'],
      ['Is the website mobile friendly?', 'Yes. Most parents browse on their phones, so every page is designed for mobile first.'],
    ],
  },
}

const card = 'bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl'

export default function IndustryWebsite({ slug }) {
  const page = INDUSTRY_PAGES[slug]
  const path = `/${slug}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    serviceType: 'Website Development',
    description: page.description,
    url: `https://chdigitalsolutions.in${path}`,
    provider: { '@id': 'https://chdigitalsolutions.in/#organization' },
    areaServed: { '@type': 'City', name: 'Mumbai' },
  }

  return (
    <>
      <SEO
        title={page.title}
        description={page.description}
        canonicalPath={path}
        schema={schema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Website Development', path: '/website-development-company-mumbai' },
          { name: page.breadcrumb, path },
        ]}
      />
      <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen">
        <Navbar />
        <div className="max-w-6xl mx-auto px-6 pt-40 pb-24">
          <BackLink />

          <h1 className="text-4xl sm:text-5xl font-semibold mb-6">{page.h1}</h1>

          <div className={`${card} p-6 mb-12`}>
            <p className="text-lg text-[var(--text-secondary)]">{page.answer}</p>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              See all our prices on the <Link to="/website-development-cost-mumbai" className="underline underline-offset-4">pricing page</Link>.
            </p>
          </div>

          <h2 className="text-3xl font-semibold mb-6">{page.needsHeading}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.needs.map(([h, t]) => (
              <div key={h} className={`${card} p-5`}>
                <h3 className="font-semibold mb-2">{h}</h3>
                <p className="text-sm text-[var(--text-muted)]">{t}</p>
              </div>
            ))}
          </div>

          <ServiceProof slugs={page.proof} heading={page.proofHeading} intro={page.proofIntro} />

          {page.extraProof && (
            <ServiceProof
              id="extra-proof"
              slugs={page.extraProof.slugs}
              heading={page.extraProof.heading}
              intro={page.extraProof.intro}
            />
          )}

          {page.bridge && (
            <div className={`${card} mt-16 p-6 text-center`}>
              <h2 className="text-xl sm:text-2xl font-semibold">{page.bridge.heading}</h2>
              <p className="mt-3 text-[var(--text-secondary)]">{page.bridge.text}</p>
              <a href={page.bridge.href} target="_blank" rel="noopener" className="mt-4 inline-block font-semibold underline underline-offset-4">
                {page.bridge.label}
              </a>
            </div>
          )}
          {page.bridge?.reviews && (
            <GoogleReviews ids={page.bridge.reviews} heading="What institutes say about ClassControl" className="mt-10" />
          )}

          <h2 className="text-3xl font-semibold mt-24 mb-8">Frequently asked questions</h2>
          <div className="space-y-6">
            {page.faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="text-xl font-semibold mb-2">{q}</h3>
                <p className="text-[var(--text-muted)]">{a}</p>
              </div>
            ))}
          </div>

          <div className={`${card} mt-16 p-8 text-center`}>
            <h2 className="text-2xl font-semibold mb-4">Get a quote for your website</h2>
            <p className="text-[var(--text-muted)] mb-6">Tell us about your institute and we will reply with a fixed price and timeline.</p>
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
