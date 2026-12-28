import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

// Numbered service index: header on the left, one-line rows on the right
const servicesData = [
  { title: 'Business Websites', description: 'Clear, fast websites that bring in enquiries.', to: '/website-development-company-mumbai' },
  { title: 'E-Commerce Stores', description: 'Online stores with orders and payments built in.', to: '/ecommerce-website-development-mumbai' },
  { title: 'Mobile Apps', description: 'Apps for your customers or your internal team.', to: '/mobile-app-development-mumbai' },
  { title: 'Custom Software & ERP', description: 'Systems built around how your business works.', to: '/erp-software-development-mumbai' },
  { title: 'WhatsApp & AI Automation', description: 'Automated replies, follow-ups and calling.', to: '/whatsapp-automation' },
  { title: 'Maintenance & Support', description: 'Updates, security and help after launch.', href: '/#contact' },
]

// Small text links to the industry pages; kept to one line so the section stays clean.
const INDUSTRY_LINKS = [
  ['/website-for-coaching-classes', 'Coaching classes'],
  ['/school-website-development', 'Schools'],
  ['/erp-software-for-manufacturers-mumbai', 'Manufacturers'],
  ['/inventory-billing-software-development', 'Retail & billing'],
  ['/job-work-management-software', 'Job work'],
  ['/salon-booking-website-development', 'Salons'],
]

export default function Services() {
  return (
    <section className="py-16 md:py-24 bg-[var(--bg-secondary)]" aria-label="Our services">
      <div className="mx-auto grid w-full max-w-[1192px] gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

        {/* Header */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Services</p>
          <h2 className="mt-3 text-[2rem] leading-[1.15] sm:text-4xl md:text-[44px] text-[var(--text-primary)]">
            What we build
          </h2>
          <p className="mt-4 max-w-sm text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
            From a single website to a complete business system.
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
            By industry:{' '}
            {INDUSTRY_LINKS.map(([to, label], i) => (
              <span key={to}>
                {i > 0 && ' · '}
                <Link to={to} className="whitespace-nowrap text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--brand)]">{label}</Link>
              </span>
            ))}
          </p>
          <a
            href="/#contact"
            className="mt-6 hidden items-center gap-2 text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors lg:inline-flex"
          >
            Discuss your project <ArrowRight size={16} />
          </a>
        </div>

        {/* Numbered list */}
        <ol className="border-t border-[var(--border-hover)]">
          {servicesData.map((service, i) => {
            const body = (
              <>
                <span className="w-8 shrink-0 pt-0.5 text-sm font-medium tabular-nums text-[var(--text-muted)] md:w-12">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold tracking-[-0.01em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--brand)] md:text-xl">
                    {service.title}
                  </span>
                  <span className="mt-1 block text-sm text-[var(--text-secondary)] md:text-[15px]">{service.description}</span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="mt-1 shrink-0 text-[var(--text-muted)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--brand)]"
                />
              </>
            )
            const className = 'group flex items-start gap-3 border-b border-[var(--border-color)] py-5 md:gap-4 md:py-6'
            return (
              <li key={service.title}>
                {service.to ? (
                  <Link to={service.to} className={className}>{body}</Link>
                ) : (
                  <a href={service.href} className={className}>{body}</a>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
