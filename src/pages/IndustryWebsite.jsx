import { Link } from 'react-router-dom'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import BackLink from '../components/BackLink'
import ServiceProof from '../components/ServiceProof'
import GoogleReviews from '../components/GoogleReviews'

// Industry landing pages (websites and software by industry). Each entry is one URL.
// Facts come from the delivered case studies in src/data/projectData.js.
const INDUSTRY_PAGES = {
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
    proofIntro: 'Chhota School, a preschool and daycare in Surat: age-wise programme guides, a campus gallery and a "Book a School Visit" flow that brought in new families.',
    bridge: null,
    faqs: [
      ['How much does a school website cost?', 'A standard school or preschool website costs ₹10,000 – ₹15,000 with us. Bigger sites with many sections or integrations are quoted on requirements. Maintenance is charged separately.'],
      ['How long does it take to build?', 'About 4 weeks. Chhota School took 4 weeks. Having programme details and campus photos ready makes it faster.'],
      ['Can parents book a school visit online?', 'Yes. The site can include a visit-booking flow so parents choose a time, and your staff get the request directly.'],
      ['Is the website mobile friendly?', 'Yes. Most parents browse on their phones, so every page is designed for mobile first.'],
    ],
  },
  'inventory-billing-software-development': {
    title: 'Inventory & Billing Software Development in Mumbai',
    description: 'Custom inventory and billing software for retail and wholesale: GST invoices, stock, purchases, udhaar and margins. Built in about 6 weeks.',
    breadcrumb: 'Inventory & Billing Software',
    parent: { name: 'ERP Software Development', path: '/erp-software-development-mumbai' },
    serviceType: 'Inventory and billing software development',
    h1: 'Custom Inventory and Billing Software for Retail and Wholesale Businesses',
    answer: 'Custom inventory and billing software with us typically costs ₹40,000 – ₹60,000 and takes about 6 weeks. It is built around how your shop or wholesale business already works: GST invoices, stock, purchases, customer credit (udhaar) and margins in one place, on mobile and desktop.',
    needsHeading: 'What the software can handle',
    needs: [
      ['GST invoices in seconds', 'Printable A4 and A5 tax invoices that you can also share on WhatsApp straight from the billing screen.'],
      ['Stock and raw materials', 'Track finished stock and raw materials, and record every purchase from your vendors with its cost.'],
      ['Customer udhaar ledger', 'See who owes you how much and since when, with due dates and a one-tap payment reminder.'],
      ['Retail and wholesale billing', 'Counter billing for walk-in customers and bulk orders for wholesale buyers in the same system.'],
      ['Margins and reports', 'Sales register, purchase history and the real margin on each product, including your batch or production cost.'],
      ['Works on your phone', 'Mobile-first screens, so you can check sales and dues from anywhere, not only at the counter.'],
    ],
    compare: {
      heading: 'Ready-made billing app or custom software?',
      intro: 'Apps like Tally, Vyapar or myBillBook suit many shops and cost less. Custom software makes sense when your business does not fit their screens.',
      columns: ['', 'Ready-made app', 'Custom software'],
      rows: [
        ['Cost', 'Lower: licence or yearly plan', 'One-time build, typically ₹40,000 – ₹60,000'],
        ['Fits your process', 'You adjust to the app', 'Built around how you already work'],
        ['Special workflows', 'Limited, for example batch production costs or your own udhaar rules', 'Whatever your business needs'],
        ['Ownership', 'Runs on the vendor’s platform', 'You own the source code and data after final payment'],
        ['Best for', 'Standard billing and stock', 'Businesses with their own way of working'],
      ],
    },
    proof: ['zevika'],
    proofHeading: 'Inventory and billing software we built',
    proofIntro: 'Zevika Premium Fragrance sells over the counter and wholesale. Their system handles batch production costs, GST invoices, vendor purchases and customer udhaar, and replaced their paper ledgers. Built in 6 weeks.',
    extraProof: {
      slugs: ['zevika-ecommerce'],
      heading: 'Also want to sell online?',
      intro: 'After their billing system, Zevika launched their own online store with us, with WhatsApp OTP login and Razorpay checkout.',
    },
    bridge: null,
    reviews: ['nikunj', 'meet'],
    faqs: [
      ['How much does custom inventory and billing software cost?', 'Typically ₹40,000 – ₹60,000 with us. The final price depends on what it has to handle, for example several branches, production costing or a link to an online store. You get a fixed quote after a requirement call.'],
      ['How long does it take?', 'About 6 weeks for a system like Zevika’s. A simpler billing and stock tool can take less.'],
      ['Can it make GST invoices?', 'Yes. The system we built for Zevika makes GST tax invoices in A4 and A5 sizes and shares them on WhatsApp.'],
      ['Is custom software better than Tally or Vyapar?', 'Not always. For standard billing and stock, a ready-made app is cheaper. Custom software is worth it when you need workflows those apps cannot handle, such as batch production costs or your own credit rules.'],
      ['Who owns the software and the data?', 'You do. After final payment you own the source code and all your data.'],
    ],
    related: [
      ['ERP software development', '/erp-software-development-mumbai'],
      ['Software for small manufacturers', '/erp-software-for-manufacturers-mumbai'],
      ['Job work and stock tracking software', '/job-work-management-software'],
      ['E-commerce website development', '/ecommerce-website-development-mumbai'],
      ['Software development company in Mumbai', '/custom-software-development-mumbai'],
    ],
    cta: { heading: 'Get a quote for your software', text: 'Tell us how your business runs today and we will reply with a fixed price and timeline.' },
  },
  'job-work-management-software': {
    title: 'Job Work & Stock Management Software for Traders | Mumbai',
    description: 'Track raw stock given to workers or job workers, what comes back, what is still pending and their payments. Custom software built in about 6 weeks.',
    breadcrumb: 'Job Work Software',
    parent: { name: 'Custom Software Development', path: '/custom-software-development-mumbai' },
    serviceType: 'Job work and stock management software development',
    h1: 'Job Work and Stock Tracking Software for Traders and Processors',
    answer: 'Job work software with us typically costs ₹40,000 – ₹60,000 and takes about 6 weeks. It records raw stock as it comes in, what you give to each worker or job worker, what comes back processed, what is still pending with them, and their payments.',
    needsHeading: 'What it tracks',
    needs: [
      ['Raw stock in', 'Record every lot of raw material as it arrives, by weight or quantity.'],
      ['Material given to workers', 'Give stock to a worker or job worker by ID or name. The date and quantity are saved automatically.'],
      ['Returns and pending stock', 'Record what comes back processed and see how much is still pending with each person.'],
      ['Worker profiles and payments', 'Each worker has a profile with their full history and payments, so settling accounts is quick.'],
      ['Daily entries and Excel reports', 'Daily lot or sack entries, and Excel reports in one click for you or your accountant.'],
      ['Your staff’s language', 'The system we built works in English and Urdu, so everyone at the godown can use it.'],
    ],
    steps: {
      heading: 'How it works',
      items: [
        ['Stock comes in', 'Add raw stock to the system as it arrives.'],
        ['Give it out', 'Assign a quantity to a worker. Their balance updates straight away.'],
        ['It comes back', 'Record the processed quantity returned. Pending stock updates on the dashboard.'],
        ['Settle and report', 'Record payments and export reports whenever you need them.'],
      ],
    },
    proof: ['stms'],
    proofHeading: 'Job work software we built',
    proofIntro: 'Super Imli Traders gives raw tamarind to local workers for cleaning. STMS replaced their pen and paper records: raw stock, cleaned stock, stock with workers and pending returns on one dashboard, in English and Urdu. Built in 6 weeks.',
    bridge: null,
    reviews: ['nikunj', 'meet'],
    faqs: [
      ['How much does job work software cost?', 'Typically ₹40,000 – ₹60,000 with us. The price depends on how many stages, products and users it needs to handle. You get a fixed quote after a requirement call.'],
      ['Which businesses is it for?', 'Any business that gives material to workers, karigars or job workers and gets it back processed, for example food processing, garments and embroidery, or packing.'],
      ['Can my staff use it in their own language?', 'Yes. The system we built for Super Imli Traders switches between English and Urdu with one tap.'],
      ['How long does it take?', 'About 6 weeks. STMS took 6 weeks from start to launch.'],
      ['Who owns the software and the data?', 'You do. After final payment you own the source code and all your data.'],
    ],
    related: [
      ['Software for small manufacturers', '/erp-software-for-manufacturers-mumbai'],
      ['Inventory and billing software', '/inventory-billing-software-development'],
      ['ERP software development', '/erp-software-development-mumbai'],
      ['Software development company in Mumbai', '/custom-software-development-mumbai'],
    ],
    cta: { heading: 'Get a quote for your software', text: 'Tell us how material moves in your business today and we will reply with a fixed price and timeline.' },
  },
  'salon-booking-website-development': {
    title: 'Salon & Beauty Booking Website Development in Mumbai',
    description: 'Booking websites for salons and at-home beauty services: treatment menu, add-ons, service areas and booking requests on WhatsApp. From ₹10,000.',
    breadcrumb: 'Salon Booking Website',
    serviceType: 'Website Development',
    h1: 'Booking Website for Salons and At-Home Beauty Services',
    answer: 'A salon or beauty website with us costs ₹10,000 – ₹15,000 for a standard site. A full booking website like the one we built for Glamique by ST, with a treatment menu, add-ons and an online booking form, is quoted on your requirements and takes about 4 weeks.',
    needsHeading: 'What a beauty booking website should have',
    needs: [
      ['Treatment menu by category', 'Skin and facial, laser and hair, bridal and more, each with its details and duration, so clients know what they are booking.'],
      ['Add-on services', 'Clients add extras to a treatment while booking, which raises the value of each appointment.'],
      ['Quick search', 'Clients find a treatment or their area in seconds instead of scrolling.'],
      ['Booking request form', 'Preferred date, time window and address in one form, so one appointment does not take ten messages.'],
      ['Service area check', 'For at-home services, a PIN code check tells clients straight away whether you cover their area.'],
      ['WhatsApp and call buttons', 'One tap to message or call, for clients who would rather talk first.'],
    ],
    proof: ['glamique-by-st'],
    proofHeading: 'Booking website we built',
    proofIntro: 'Glamique by ST offers at-home skin, laser, hair and bridal treatments across Mumbai. Their website lets clients browse treatments, pick add-ons, check their area and request an in-home appointment. Built in 4 weeks.',
    bridge: null,
    reviews: ['meet'],
    faqs: [
      ['How much does a salon booking website cost?', 'A standard salon or beauty website costs ₹10,000 – ₹15,000 with us. A full booking website with a treatment directory, add-ons and a booking form is quoted on your requirements. Maintenance is charged separately.'],
      ['How long does it take?', 'About 4 weeks. Glamique by ST took 4 weeks. Having your treatment list, prices and photos ready makes it faster.'],
      ['Does it work for a salon with a fixed location?', 'Yes. A salon shows its address, timings and map instead of the area check, and the booking form works the same way.'],
      ['Can clients pay online when they book?', 'Yes, online payment with Razorpay can be added, as we have done for our e-commerce clients. It is included in your quote if you need it.'],
      ['Can booking confirmations go out on WhatsApp?', 'Yes. Booking requests can come to your WhatsApp, and automatic confirmations and reminders can be added with our WhatsApp automation service.'],
    ],
    related: [
      ['Website development company in Mumbai', '/website-development-company-mumbai'],
      ['WhatsApp automation', '/whatsapp-automation'],
      ['What small businesses automate on WhatsApp', '/blog/whatsapp-automation-for-small-business-india'],
      ['Website prices in Mumbai', '/website-development-cost-mumbai'],
    ],
    cta: { heading: 'Get a quote for your booking website', text: 'Tell us about your salon or service and we will reply with a fixed price and timeline.' },
  },
}

const card = 'bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl'

// Last content update for all industry pages. Change both when a page changes,
// or set `updated` / `updatedLabel` on a single page entry.
const UPDATED = '2026-12-21'
const UPDATED_LABEL = '21 December 2026'

const DEFAULT_PARENT = { name: 'Website Development', path: '/website-development-company-mumbai' }
const DEFAULT_CTA = {
  heading: 'Get a quote for your website',
  text: 'Tell us about your institute and we will reply with a fixed price and timeline.',
}

export default function IndustryWebsite({ slug }) {
  const page = INDUSTRY_PAGES[slug]
  const path = `/${slug}`
  const parent = page.parent || DEFAULT_PARENT
  const cta = page.cta || DEFAULT_CTA
  const updated = page.updated || UPDATED
  const updatedLabel = page.updatedLabel || UPDATED_LABEL
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `https://chdigitalsolutions.in${path}#webpage`,
        url: `https://chdigitalsolutions.in${path}`,
        name: page.h1,
        dateModified: updated,
        publisher: { '@id': 'https://chdigitalsolutions.in/#organization' },
      },
      {
        '@type': 'Service',
        name: page.h1,
        serviceType: page.serviceType || 'Website Development',
        description: page.description,
        url: `https://chdigitalsolutions.in${path}`,
        provider: { '@id': 'https://chdigitalsolutions.in/#organization' },
        areaServed: { '@type': 'City', name: 'Mumbai' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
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
          parent,
          { name: page.breadcrumb, path },
        ]}
      />
      <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen">
        <Navbar />
        <div className="max-w-6xl mx-auto px-6 pt-40 pb-24">
          <BackLink to="/" label="Back to home" />

          <h1 className="text-4xl sm:text-5xl font-semibold mb-3">{page.h1}</h1>
          <p className="mb-6 text-sm text-[var(--text-muted)]">
            CH Digital Solutions, Mumbai · Updated <time dateTime={updated}>{updatedLabel}</time>
          </p>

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

          {page.steps && (
            <section className="mt-24">
              <h2 className="text-3xl font-semibold mb-6">{page.steps.heading}</h2>
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {page.steps.items.map(([h, t], i) => (
                  <li key={h} className={`${card} p-5`}>
                    <span className="text-sm font-semibold text-[var(--text-muted)]">Step {i + 1}</span>
                    <h3 className="mt-1 font-semibold mb-2">{h}</h3>
                    <p className="text-sm text-[var(--text-muted)]">{t}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {page.compare && (
            <section className="mt-24">
              <h2 className="text-3xl font-semibold mb-4">{page.compare.heading}</h2>
              <p className="max-w-3xl text-[var(--text-muted)] mb-8">{page.compare.intro}</p>
              {/* Grid instead of a table: on mobile each row stacks, so no column is hidden off-screen. */}
              <div className={`${card} text-sm`}>
                <div className="hidden sm:grid grid-cols-[160px_1fr_1fr] gap-4 border-b border-[var(--border-color)] p-4 font-semibold">
                  {page.compare.columns.map((c, i) => <div key={i}>{c}</div>)}
                </div>
                {page.compare.rows.map(([label, a, b]) => (
                  <div key={label} className="grid gap-2 sm:grid-cols-[160px_1fr_1fr] sm:gap-4 border-b border-[var(--border-color)] p-4 last:border-0">
                    <div className="font-semibold">{label}</div>
                    <div className="text-[var(--text-muted)]">
                      <span className="sm:hidden font-semibold">{page.compare.columns[1]}: </span>{a}
                    </div>
                    <div className="text-[var(--text-secondary)]">
                      <span className="sm:hidden font-semibold">{page.compare.columns[2]}: </span>{b}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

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

          {page.reviews && <GoogleReviews ids={page.reviews} heading="What our clients say" />}

          <h2 className="text-3xl font-semibold mt-24 mb-8">Frequently asked questions</h2>
          <div className="space-y-6">
            {page.faqs.map(([q, a]) => (
              <div key={q}>
                <h3 className="text-xl font-semibold mb-2">{q}</h3>
                <p className="text-[var(--text-muted)]">{a}</p>
              </div>
            ))}
          </div>

          {page.related && (
            <nav aria-label="Related services" className="mt-16">
              <h2 className="text-xl font-semibold mb-4">Related services</h2>
              <ul className="flex flex-wrap gap-3">
                {page.related.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className={`${card} inline-flex min-h-11 items-center px-4 text-sm font-semibold hover:border-[var(--border-hover)] transition-colors`}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className={`${card} mt-16 p-8 text-center`}>
            <h2 className="text-2xl font-semibold mb-4">{cta.heading}</h2>
            <p className="text-[var(--text-muted)] mb-6">{cta.text}</p>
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
