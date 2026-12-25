import { Link } from 'react-router-dom'
import { projects } from '../data/projectData'

// Real delivered projects shown as proof on a service page.
// Pass project slugs in the order they should appear.
export default function ServiceProof({ slugs, heading = 'Projects we have delivered', intro, id = 'service-proof' }) {
  const items = slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean)
  if (!items.length) return null
  // A single project gets one wide horizontal card instead of a lonely grid column.
  const single = items.length === 1

  return (
    <section className="mt-24" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">{heading}</h2>
      {intro && <p className="mt-3 max-w-2xl text-[var(--text-muted)]">{intro}</p>}

      <div className={single ? 'mt-8 max-w-4xl' : 'mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3'}>
        {items.map((p) => (
          <article key={p.slug} className={`flex flex-col overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] ${single ? 'md:flex-row' : ''}`}>
            {p.coverImage && (
              <img
                src={p.coverImage}
                alt={`${p.name} ${p.category.toLowerCase()} built by CH Digital Solutions`}
                width="640"
                height="400"
                loading="lazy"
                decoding="async"
                className={`aspect-[16/10] w-full object-cover ${single ? 'md:aspect-auto md:w-[42%] md:shrink-0' : ''}`}
              />
            )}
            <div className={`flex flex-1 flex-col p-5 ${single ? 'md:p-7' : ''}`}>
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                {p.category} · Delivered in {p.duration}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">{p.name}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{p.shortDesc}</p>
              {p.testimonial?.quote && (
                <blockquote className="mt-4 border-l-2 border-[var(--border-color)] pl-3 text-sm italic text-[var(--text-muted)]">
                  “{p.testimonial.quote}”
                  {p.testimonial.role && <span className="mt-1 block not-italic">- {p.testimonial.role}</span>}
                </blockquote>
              )}
              <Link to={`/project/${p.slug}`} className="mt-auto pt-4 text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4">
                Read the {p.name} case study
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
