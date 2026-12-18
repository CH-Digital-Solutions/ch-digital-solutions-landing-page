// Client logo strip + headline numbers, shown directly under the hero

const CLIENTS = [
  { name: 'STMS', file: 'stms' },
  { name: 'BloomTale', file: 'bloomtale' },
  { name: 'MindSeeds Tutorials', file: 'mindseeds-tutorials' },
  { name: 'Dreamers Classes', file: 'dreamers-classes' },
  { name: 'Chhota School', file: 'chhota-school-logo' },
  { name: 'Zevika', file: 'zevika' },
  { name: 'Glamique by ST', file: 'glamique-by-st' },
  { name: 'Frozen FoodWala', file: 'frozen-foodwala' },
  { name: 'Muaz Bin Jabal Academy', file: 'muaz-bin-jabal' },
  { name: 'Al Falah Classes', file: 'al-falah' },
  { name: 'Amol Group Tuitions', file: 'amol-group-tuitions' },
  { name: 'Forge Tuitions', file: 'forge' },
  { name: 'Kesarwani Classes', file: 'kesarwani' },
  { name: 'Magnetic Science Institute', file: 'magnetic-science-institute' },
  { name: 'Muntazar Classes', file: 'muntazar' },
  { name: 'Prodigy Private Tuitions', file: 'prodigy' },
  { name: "Ranjit's Academy", file: 'ranjit-s-academy' },
  { name: 'Universal House of Education', file: 'universal' },
]

const STATS = [
  { value: '8', label: 'Client projects delivered' },
  { value: '10+', label: 'Institutes running on ClassControl' },
  { value: '5', label: 'In-house software products' },
]

export default function Clients() {
  return (
    <section className="border-y border-[var(--border-color)] bg-[var(--bg-card)] pt-10 pb-4 md:pt-14 md:pb-8" aria-label="Clients">
      <div className="mx-auto w-full max-w-[1192px] px-5">
        <p className="text-center text-sm font-medium text-[var(--text-muted)]">
          Trusted by growing businesses and coaching institutes
        </p>

        {/* Logo marquee (static, wrapped row when reduced motion is requested) */}
        <div className="logo-marquee mt-8">
          <div className="logo-track">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <img
                key={i}
                src={`/clients/${c.file}.webp`}
                alt={i < CLIENTS.length ? c.name : ''}
                aria-hidden={i >= CLIENTS.length}
                title={c.name}
                width="64"
                height="64"
                loading="lazy"
                className="logo-item"
              />
            ))}
          </div>
        </div>

        {/* Numbers */}
        <dl className="mt-10 grid grid-cols-3 divide-x divide-[var(--border-color)] border-t border-[var(--border-color)] md:mt-12">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 pt-6 text-center md:pt-8">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] md:text-5xl">{s.value}</dd>
              <dd className="mt-2 text-xs leading-snug text-[var(--text-secondary)] md:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
