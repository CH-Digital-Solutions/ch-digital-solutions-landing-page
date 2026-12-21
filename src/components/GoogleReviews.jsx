import { useCallback, useEffect, useRef, useState } from 'react'
import { Star, ArrowUpRight } from 'lucide-react'

// Real reviews from our Google Business Profile, quoted word for word.
// Shown as visible content only: no AggregateRating/Review schema, because
// Google does not allow self-serving review markup for a business's own site.
const GBP_URL = 'https://share.google/4MJUzlTBefjXswXBH'

const REVIEWS = {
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

const AUTOPLAY_MS = 5000 // time each review stays before sliding to the next
const RESUME_MS = 8000 // pause after the visitor touches the slider
const LONG_TEXT = 220 // reviews longer than this get "Read more" on mobile

const cardsOf = (track) => Array.from(track?.children || [])

function ReviewCard({ r, single, onExpand }) {
  const [open, setOpen] = useState(false)
  const long = r.text.length > LONG_TEXT
  return (
    <figure
      className={`flex flex-col rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 ${
        single ? 'w-full' : 'w-[85%] shrink-0 snap-center sm:w-[60%] md:w-auto'
      }`}
    >
      <Stars n={r.rating} />
      <blockquote
        className={`mt-4 flex-1 text-[15px] leading-relaxed text-[var(--text-secondary)] ${
          long && !open ? 'line-clamp-6 md:line-clamp-none' : ''
        }`}
      >
        “{r.text}”
      </blockquote>
      {long && !open && (
        <button
          type="button"
          onClick={() => { setOpen(true); onExpand() }}
          className="mt-2 inline-flex min-h-11 items-center self-start text-sm font-semibold text-[var(--text-primary)] underline underline-offset-4 md:hidden"
        >
          Read more
        </button>
      )}
      <figcaption className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
        {r.name} <span className="font-normal text-[var(--text-muted)]">· Google review</span>
      </figcaption>
    </figure>
  )
}

export default function GoogleReviews({ ids, heading = 'What our clients say', className = 'mt-24' }) {
  const items = ids.map((id) => REVIEWS[id]).filter(Boolean)
  const single = items.length < 2
  const trackRef = useRef(null)
  const pausedUntil = useRef(0)
  const stopped = useRef(false) // set once a visitor opens a review to read it
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const setCurrent = (i) => { activeRef.current = i; setActive(i) }

  const goTo = useCallback((i) => {
    const track = trackRef.current
    const card = cardsOf(track)[i]
    if (!track || !card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    })
  }, [])

  // Track which card is centred, for the dots.
  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const mid = track.scrollLeft + track.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    cardsOf(track).forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid)
      if (d < bestDist) { bestDist = d; best = i }
    })
    if (best !== activeRef.current) setCurrent(best)
  }

  const pause = () => { pausedUntil.current = Date.now() + RESUME_MS }

  // Slow autoplay on mobile only. Skipped for reduced motion, when the
  // slider is off-screen, while the tab is hidden, and after a touch.
  useEffect(() => {
    if (single) return undefined
    const mobile = window.matchMedia('(max-width: 767px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.5 })
    if (trackRef.current) io.observe(trackRef.current)
    const timer = setInterval(() => {
      if (!mobile.matches || reduce.matches || !visible || document.hidden) return
      if (stopped.current || Date.now() < pausedUntil.current) return
      // The scroll fires onScroll, which updates the dots.
      goTo((activeRef.current + 1) % items.length)
    }, AUTOPLAY_MS)
    return () => { clearInterval(timer); io.disconnect() }
  }, [single, items.length, goTo])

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
      {/* Mobile: swipeable row that slides slowly on its own. md and up: plain grid. */}
      <div
        ref={trackRef}
        onScroll={single ? undefined : onScroll}
        onPointerDown={pause}
        onTouchStart={pause}
        className={
          single
            ? 'mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3'
            : 'relative mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-3'
        }
        aria-roledescription={single ? undefined : 'carousel'}
        aria-label={single ? undefined : 'Google reviews'}
      >
        {items.map((r) => (
          <ReviewCard key={r.name} r={r} single={single} onExpand={() => { stopped.current = true }} />
        ))}
      </div>

      {!single && (
        <div className="mt-3 flex justify-center gap-1 md:hidden">
          {items.map((r, i) => (
            <button
              key={r.name}
              type="button"
              aria-label={`Show review ${i + 1} of ${items.length}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => { pause(); setCurrent(i); goTo(i) }}
              className="flex h-9 min-w-9 items-center justify-center px-1"
            >
              <span className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-[var(--brand)]' : 'w-1.5 bg-[var(--border-hover)]'}`} />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
