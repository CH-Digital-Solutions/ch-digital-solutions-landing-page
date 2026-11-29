// Shared heading block used by every homepage section
export default function SectionHeader({ eyebrow, title, description, action, align = 'left' }) {
  const centered = align === 'center'
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${centered ? 'md:flex-col md:items-center text-center' : ''}`}>
      <div className={`max-w-2xl ${centered ? 'mx-auto' : ''}`}>
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">{eyebrow}</p>
        <h2 className="mt-3 text-[2rem] leading-[1.15] sm:text-4xl md:text-[44px] text-[var(--text-primary)]">{title}</h2>
        {description && (
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
