import { useEffect, useRef, useState, Children } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/*
 * Swipeable row of cards.
 * Phones: one card with a peek of the next, plus pagination dots.
 * md and up: `cols` cards per view; arrows appear only when there are more cards than fit.
 */
export default function Carousel({ children, cols = 3, label }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)
  const slides = Children.toArray(children)

  const update = () => {
    const track = trackRef.current
    if (!track) return
    const first = track.firstElementChild
    const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 1
    setActive(Math.min(slides.length - 1, Math.round(track.scrollLeft / step)))
    setCanPrev(track.scrollLeft > 4)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4)
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const scrollToIndex = (i) => {
    const track = trackRef.current
    const slide = track?.children[i]
    if (slide) track.scrollTo({ left: slide.offsetLeft - track.firstElementChild.offsetLeft, behavior: 'smooth' })
  }

  const page = (dir) => {
    const track = trackRef.current
    if (track) track.scrollBy({ left: dir * track.clientWidth, behavior: 'smooth' })
  }

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        onScroll={update}
        className="carousel-track -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-1 md:mx-0 md:gap-6 md:scroll-px-0 md:px-0"
        style={{ '--cols': cols }}
      >
        {slides.map((child, i) => (
          <div key={i} className="carousel-slide snap-start shrink-0">
            {child}
          </div>
        ))}
      </div>

      {/* Dots (phones) */}
      <div className="mt-4 flex justify-center md:hidden">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollToIndex(i)}
            className="flex h-9 min-w-9 items-center justify-center px-1"
          >
            {/* Small visible dot inside a 36px tap target */}
            <span className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-[var(--brand)]' : 'w-1.5 bg-[var(--border-hover)]'}`} />
          </button>
        ))}
      </div>

      {/* Arrows (md and up, only when cards overflow) */}
      {(canPrev || canNext) && (
        <div className="mt-8 hidden justify-end gap-2 md:flex">
          <button
            type="button"
            aria-label="Previous"
            disabled={!canPrev}
            onClick={() => page(-1)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--border-hover)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] disabled:opacity-35"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next"
            disabled={!canNext}
            onClick={() => page(1)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--border-hover)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] disabled:opacity-35"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}
