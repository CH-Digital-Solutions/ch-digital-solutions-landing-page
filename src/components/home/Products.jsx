import React from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import Carousel from './Carousel'

// Product artwork lives in /public/home; replace a file there to update its card
const PRODUCTS = [
  {
    id: 'classcontrol',
    name: 'ClassControl',
    tag: 'Coaching institute management',
    description: 'Students, batches, attendance, fees and enquiries for coaching institutes - all in one place.',
    image: '/home/web-mobile.webp',
    logo: '/products/ClassControl logo square.svg',
    href: 'https://www.classcontrol.online/',
  },
  {
    id: 'nexamify',
    name: 'Nexamify',
    tag: 'Online examination platform',
    description: 'CBT-style practice tests for NEET, JEE and competitive exams, with detailed performance reports.',
    image: '/home/nexamify.webp',
    logo: '/products/Nexamify.svg',
    href: 'https://nexamify.onrender.com/',
  },
  {
    id: 'outvia',
    name: 'Outvia',
    tag: 'WhatsApp automation',
    description: 'Automate replies, send broadcasts and manage customer conversations on WhatsApp.',
    image: '/home/outvia.webp',
    logo: '/products/Outvia Logo square.svg',
    href: 'https://outvia.tech/',
  },
  {
    id: 'qp-generator',
    name: 'Question Paper Generator',
    tag: 'For schools & coaching institutes',
    description: 'Create balanced, print-ready question papers in minutes - choose class, subject, chapters and marks.',
    image: '/home/qp-generator.webp',
  },
  {
    id: 'qp-checker',
    name: 'Question Paper Checker',
    tag: 'For schools & coaching institutes',
    description: 'Check answer sheets faster and more consistently, with question-wise marks and a clear result per student.',
    image: '/home/qp-checker.webp',
  },
]

export default function Products() {
  return (
    <section className="py-16 md:py-24" aria-label="Our products">
      <div className="mx-auto w-full max-w-[1192px] px-5">
        <SectionHeader
          eyebrow="Our products"
          title="Products built by our team"
          description="Ready-to-use products for coaching institutes and growing businesses."
        />

        <div className="mt-12">
          <Carousel cols={3} label="Our products">
            {PRODUCTS.map((p) => (
              <article
                key={p.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]"
              >
                <div className="aspect-[3/2] overflow-hidden border-b border-[var(--border-color)] bg-[#eef2f9]">
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    {p.logo && <img src={p.logo} alt="" className="size-9 rounded-lg object-contain" />}
                    <div>
                      <h3 className="text-xl leading-tight text-[var(--text-primary)]">{p.name}</h3>
                      <p className="mt-0.5 text-[13px] text-[var(--text-muted)]">{p.tag}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.description}</p>
                  <div className="mt-auto pt-6">
                    {p.href ? (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        id={`product-btn-${p.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors"
                      >
                        Visit website <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <a
                        href="/#contact"
                        data-open-contact="true"
                        id={`product-btn-${p.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--brand)] transition-colors"
                      >
                        Request a demo <ArrowRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  )
}
