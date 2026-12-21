import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

// Short, factual answers about the company. Search engines and AI assistants
// quote answers like these directly, so every fact here must stay owner-confirmed
// and match the pricing page, the About page and the Organization schema.
const QA = [
  {
    q: 'What does CH Digital Solutions do?',
    a: 'CH Digital Solutions is a software and website development company in Agripada, Mumbai, close to Byculla and Mumbai Central. We build business websites, online stores, custom software, ERP systems, mobile apps and WhatsApp automation for small businesses, coaching institutes, schools and growing brands.',
  },
  {
    q: 'Where is your office?',
    a: 'Our office is at Modern Enclave, Shree Sai Co-operative Housing Society, 25, Gell Street, New Police Line, Agripada, Mumbai 400011. We are open Monday to Saturday, 24 hours, and closed on Sunday.',
    link: ['/software-company-agripada-byculla', 'Visit our Agripada office'],
  },
  {
    q: 'How much does a website or software cost?',
    a: 'A business website costs ₹10,000 – ₹15,000. An online store starts at ₹3,000 per month, or from ₹30,000 for a custom store. Custom software typically costs ₹40,000 – ₹60,000. ERP systems and mobile apps are quoted after a requirement call.',
    link: ['/website-development-cost-mumbai', 'See all prices'],
  },
  {
    q: 'How long does a project take?',
    a: 'Websites usually take about 4 weeks. Business systems and ERPs take 6 to 8 weeks, depending on what they need to handle.',
  },
  {
    q: 'What have you built?',
    a: 'We have delivered 9 client projects, including a retail and billing ERP for Zevika, job work software for Super Imli Traders, a multi-branch coaching system for MindSeeds Tutorials, a preschool website for Chhota School and an online store for BloomTale. We also build and run our own products, ClassControl and Outvia.',
    link: ['/projects', 'See our projects'],
  },
  {
    q: 'Who owns the software and the data?',
    a: 'You do. After final payment you own the source code and all your data.',
  },
  {
    q: 'Do you work with businesses outside Mumbai?',
    a: 'Yes. We work with businesses across Mumbai and India. Clients in Mumbai can also meet us at our office in Agripada.',
  },
  {
    q: 'Is CH Digital Solutions a registered business?',
    a: 'Yes. CH Digital Solutions is an Udyam-registered MSME, founded on 15 October 2025.',
    link: ['/about', 'About us'],
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: QA.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function QuickAnswers() {
  return (
    <section className="mx-auto w-full max-w-[1192px] px-5 py-16 md:py-20" aria-labelledby="quick-answers-heading">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">FAQ</p>
          <h2 id="quick-answers-heading" className="mt-3 text-[2rem] leading-[1.15] sm:text-4xl text-[var(--text-primary)]">
            Quick answers
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[var(--text-secondary)]">
            The things people usually ask us first: what we do, where we are and what it costs.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
          {QA.map(({ q, a, link }) => (
            <details key={q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[var(--text-primary)] sm:text-lg [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-5 pr-8">
                <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{a}</p>
                {link && (
                  <Link to={link[0]} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4">
                    {link[1]}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </section>
  )
}
