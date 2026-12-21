import { Star, ArrowUpRight } from 'lucide-react'

// Real reviews from our Google Business Profile, quoted word for word.
// Shown as visible content only: no AggregateRating/Review schema, because
// Google does not allow self-serving review markup for a business's own site.
export const GBP_URL = 'https://share.google/4MJUzlTBefjXswXBH'

export const REVIEWS = {
  saif: {
    name: 'Saif Khan',
    rating: 5,
    text: "CH Solution has significantly reduced the manual work at our institute, especially in areas like: Attendance Management, Fees Management, Marketing & Lead Management, Overall Administrative Work. If you're looking to automate and streamline your business operations, I highly recommend contacting CH Solution. They provide customized automation solutions at affordable prices and can help make your day-to-day operations much easier and more efficient.",
  },
  meet: {
    name: 'Meet',
    rating: 5,
    text: 'I had a good experience with them. The team was professional, responsive, and supportive throughout the process. Their service was delivered on time, and they were always available to answer questions and provide assistance. Wishing the team continued success and growth.',
  },
  nikunj: {
    name: 'Nikunj Jariwala',
    rating: 5,
    text: 'Excellent service...Everyday task become so easy..',
  },
  gaus: {
    name: 'Mohammad Gaus Patel',
    rating: 5,
    text: 'Class Control is an outstanding app for managing classes, student attendance, and fee tracking. It has significantly streamlined our daily administrative tasks and saved a lot of time. The user interface is clean, intuitive, and very easy to navigate. Highly recommended for coaching institutes, tutors, and schools!',
  },
}

function Stars({ n }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} className={i < n ? 'fill-[#F5B301] text-[#F5B301]' : 'text-[var(--border-hover)]'} />
      ))}
    </div>
  )
}

export default function GoogleReviews({ ids, heading = 'What our clients say', className = 'mt-24' }) {
  const items = ids.map((id) => REVIEWS[id]).filter(Boolean)
  return (
    <section className={className} aria-labelledby="google-reviews-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="google-reviews-heading" className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">{heading}</h2>
          <p className="mt-2 text-[var(--text-muted)]">Reviews from our clients on Google.</p>
        </div>
        <a
          href={GBP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4"
        >
          Read all reviews on Google <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((r) => (
          <figure key={r.name} className="flex flex-col rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
            <Stars n={r.rating} />
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--text-secondary)]">“{r.text}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
              {r.name} <span className="font-normal text-[var(--text-muted)]">· Google review</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
