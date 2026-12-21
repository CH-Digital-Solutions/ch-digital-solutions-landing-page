import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Carousel from './Carousel'

/* ── Featured case studies on the homepage ── */
const projects = [
  {
    id: 'stms',
    name: 'STMS',
    category: 'Management system',
    summary: 'Replaced paper records for a tamarind trading business - stock, assignments and payments in one system.',
    url: '/project/stms',
    mockupImage: '/Coverpage/STMS Mockup.webp',
  },
  {
    id: 'bloomtale',
    name: 'BloomTale',
    category: 'E-commerce',
    summary: 'An online store for a boutique flower and gifting business, with a smooth mobile-first checkout.',
    url: '/project/bloomtale',
    mockupImage: '/Coverpage/Bloomtale Mockups.webp',
  },
  {
    id: 'mindseeds',
    name: 'MindSeeds Tutorials',
    category: 'Custom Institute System',
    summary: 'A multi-branch ERP for a coaching institute - attendance, fees, staff and enquiries.',
    url: '/project/mindseeds-tutorials',
    mockupImage: '/Coverpage/Mindseeds Mockup.webp',
  },
]

export default function Work() {
  return (
    <section className="py-16 md:py-24 bg-[var(--bg-secondary)]" aria-label="Featured Projects">
      <div className="mx-auto w-full max-w-[1192px] px-5">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects built for real businesses"
          description="A few systems and websites we have designed and delivered for our clients."
          action={
            <Link
              to="/projects"
              className="hidden md:inline-flex items-center gap-2 text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors"
            >
              View all projects <ArrowRight size={16} />
            </Link>
          }
        />

        <div className="mt-12">
          <Carousel cols={3} label="Selected work">
            {projects.map((proj) => (
              <Link
                key={proj.id}
                to={proj.url}
                id={`work-card-${proj.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]"
              >
                <div className="aspect-[800/648] overflow-hidden bg-[#0b0b0c]">
                  <img
                    src={proj.mockupImage}
                    alt={`${proj.name} project screens`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">{proj.category}</p>
                  <h3 className="mt-2 text-xl text-[var(--text-primary)]">{proj.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{proj.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--brand)] transition-colors">
                    Read case study <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </Carousel>
        </div>

        <Link
          to="/projects"
          className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-[var(--cta2-border)] text-[15px] font-medium text-[var(--text-primary)] md:hidden"
        >
          View all projects <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}
