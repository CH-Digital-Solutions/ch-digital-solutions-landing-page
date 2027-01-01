import { useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './WorkStage.css'

// Visitors pick their kind of business and see a real project we delivered for
// one like it. Every panel is in the HTML, so search engines read all of them.
// item: { tab, client, color, text, time, to, desktop?, phone?, alt }
export default function WorkStage({ prompt, items }) {
  const [active, setActive] = useState(0)
  const [switched, setSwitched] = useState(false)
  const tabs = useRef([])
  const id = useId()

  const pick = (i, focus) => {
    if (i !== active) setSwitched(true)
    setActive(i)
    if (focus) tabs.current[i]?.focus()
  }

  const onKeyDown = (e) => {
    const last = items.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    pick(next, true)
  }

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
        <p id={`${id}-prompt`} className="shrink-0 font-semibold text-[var(--text-primary)]">{prompt}</p>
        <div role="tablist" aria-labelledby={`${id}-prompt`} onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {items.map((it, i) => (
            <button
              key={it.tab}
              ref={(el) => { tabs.current[i] = el }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-panel-${i}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => pick(i)}
              className={`min-h-11 cursor-pointer rounded-full border px-3 text-[14px] leading-tight font-medium transition-colors sm:px-4 sm:text-[15px] ${
                i === active
                  ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-text)]'
                  : 'border-[var(--border-medium)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {it.tab}
            </button>
          ))}
        </div>
      </div>

      {items.map((it, i) => {
        const first = i === 0
        const load = first ? { fetchPriority: 'high' } : { loading: 'lazy' }
        return (
          <div key={it.tab} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} className="mt-5">
            <div className={`work-stage ${switched ? 'work-stage--switched' : ''}`} style={{ backgroundColor: it.color }}>
              {it.desktop && (
                <img
                  className={`work-stage__desktop ${it.phone ? '' : 'work-stage__desktop--solo'}`}
                  src={`/service/${it.desktop}-1200.webp`}
                  srcSet={`/service/${it.desktop}-720.webp 720w, /service/${it.desktop}-1200.webp 1200w`}
                  sizes="(min-width: 1192px) 900px, (min-width: 768px) 75vw, 115vw"
                  width="1200"
                  height="564"
                  alt={it.alt}
                  decoding="async"
                  {...load}
                />
              )}
              {it.phone && (
                <img
                  className={`work-stage__phone ${it.desktop ? '' : 'work-stage__phone--solo'}`}
                  src={`/service/${it.phone}-phone.webp`}
                  width="360"
                  height="738"
                  alt={it.desktop ? `${it.client} on a phone` : it.alt}
                  decoding="async"
                  loading={first ? undefined : 'lazy'}
                />
              )}
            </div>
            <div className="mt-5 grid gap-2 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-12">
              <p className="max-w-[62ch] text-[17px] leading-relaxed text-[var(--text-secondary)]">
                <strong className="font-semibold text-[var(--text-primary)]">{it.client}.</strong> {it.text}
              </p>
              <p className="text-[15px] text-[var(--text-secondary)] md:text-right">
                Built in {it.time}
                <Link to={it.to} className="flex min-h-11 items-center font-semibold text-[var(--text-primary)] underline underline-offset-4 md:min-h-8 md:justify-end">
                  See the {it.client} project
                </Link>
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
