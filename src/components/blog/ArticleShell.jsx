import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import Navbar from '../home/Navbar'
import Footer from '../home/Footer'
import SEO from '../SEO'
import BackLink from '../BackLink'

// Shared layout for every blog post, markdown or JSX, so all articles look the
// same: header, readable body (styled by .article in index.css), one CTA and
// a few related links. Keep the copy in posts plain and factual.
export default function ArticleShell({
  path,
  seoTitle,
  description,
  title,
  category,
  published,
  updated,
  updatedLabel,
  readMinutes,
  related = [],
  children,
}) {
  const url = `https://chdigitalsolutions.in${path}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: 'https://chdigitalsolutions.in/og-image.png',
    author: { '@id': 'https://chdigitalsolutions.in/#organization' },
    publisher: { '@id': 'https://chdigitalsolutions.in/#organization' },
    datePublished: published || updated,
    dateModified: updated,
    mainEntityOfPage: url,
  }

  return (
    <>
      <SEO
        title={seoTitle}
        description={description}
        canonicalPath={path}
        schema={schema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: title, path },
        ]}
      />
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar />
        <main className="mx-auto max-w-[760px] px-5 pb-24 pt-36 md:pt-40">
          <BackLink />

          <header className="border-b border-[var(--border-color)] pb-8">
            {category && (
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">{category}</p>
            )}
            <h1 className="mt-3 text-[2rem] leading-[1.15] sm:text-[2.6rem]">{title}</h1>
            <p className="mt-4 text-sm text-[var(--text-muted)]">
              CH Digital Solutions · Updated <time dateTime={updated}>{updatedLabel}</time>
              {readMinutes ? <> · {readMinutes} min read</> : null}
            </p>
          </header>

          <article className="article mt-10">{children}</article>

          <section className="mt-16 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 sm:p-9">
            <h2 className="text-2xl">Planning something similar?</h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Tell us what you need. We will tell you what to build, how long it takes and what it costs.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/919022863917"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-6 text-[15px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
              >
                <MessageCircle size={18} /> WhatsApp us
              </a>
              <Link
                to="/website-development-cost-mumbai"
                className="inline-flex min-h-12 items-center rounded-full border border-[var(--border-hover)] px-6 text-[15px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)]"
              >
                See our prices
              </Link>
            </div>
          </section>

          {related.length > 0 && (
            <nav aria-label="Keep reading" className="mt-14">
              <h2 className="text-xl">Keep reading</h2>
              <ul className="mt-4 border-t border-[var(--border-color)]">
                {related.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="group flex items-center justify-between gap-4 border-b border-[var(--border-color)] py-4 text-[15px] font-medium">
                      <span className="transition-colors group-hover:text-[var(--brand)]">{label}</span>
                      <ArrowUpRight size={18} className="shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--brand)]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </main>
        <Footer />
      </div>
    </>
  )
}
