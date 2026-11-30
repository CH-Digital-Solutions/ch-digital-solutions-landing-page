import SectionHeader from './SectionHeader'
import Carousel from './Carousel'

// Card illustrations live in /public/home; replace a file there to update its card
const CAPABILITIES = [
  {
    title: 'Website Design',
    text: 'Professional websites with clear UI/UX - designed to explain your business and bring in enquiries.',
    image: '/home/uiux-design.webp',
  },
  {
    title: 'Custom Software & ERP',
    text: 'Systems built around how your business works - operations, finance, staff and reports in one place.',
    image: '/home/custom-software.webp',
  },
  {
    title: 'Web & Mobile Apps',
    text: 'Web applications, e-commerce stores and mobile apps for your customers or your team.',
    image: '/home/web-mobile-apps.webp',
  },
  {
    title: 'Automation',
    text: 'WhatsApp, AI calling and workflow automation that take repetitive work off your team.',
    image: '/home/automation.webp',
  },
]

export default function Capabilities() {
  return (
    <section className="py-16 md:py-24" aria-label="What we do">
      <div className="mx-auto w-full max-w-[1192px] px-5">
        <SectionHeader
          eyebrow="What we do"
          title="From first idea to software your team relies on"
          description="We plan, design and build complete systems - and stay with you after launch."
        />

        <div className="mt-12">
          <Carousel cols={4} label="What we do">
            {CAPABILITIES.map((c) => (
              <article
                key={c.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]"
              >
                <div className="aspect-[3/2] overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                  <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl text-[var(--text-primary)]">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{c.text}</p>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  )
}
