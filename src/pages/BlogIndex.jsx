import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import frontMatter from 'front-matter'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'

// Markdown posts are read from src/content/blogs; JSX posts are listed here.
// Keep titles and descriptions in step with each post.
const markdownFiles = import.meta.glob('../content/blogs/*.md', { query: '?raw', import: 'default' })

const JSX_POSTS = [
  {
    slug: '/website-development-cost-mumbai',
    title: 'Website Development Cost in Mumbai (2026)',
    description: 'Our real prices for websites, online stores, custom software, ERPs and apps, and what changes the price.',
    date: '2026-12-21',
    category: 'Pricing',
  },
  {
    slug: '/cost-of-custom-software-development-india',
    title: 'How Much Does Custom Software Cost in India?',
    description: 'What small businesses actually pay, what changes the price, and timelines from projects we have built.',
    date: '2026-06-13',
    category: 'Pricing',
  },
  {
    slug: '/how-to-build-ecommerce-website',
    title: 'How to Build an E-commerce Website, Step by Step',
    description: 'Setup, products, payments, delivery, the policy pages Razorpay asks for, and launch.',
    date: '2025-01-15',
    category: 'Guide',
  },
  {
    slug: '/react-vs-wordpress-for-startups',
    title: 'React vs WordPress: Which Should Your Business Use?',
    description: 'What each one is good at, cost and upkeep, and how to choose.',
    date: '2026-06-13',
    category: 'Guide',
  },
]

const blogIndexSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Blog | CH Digital Solutions',
  description: 'Practical guides on websites, custom software, ERPs and costs for small businesses in Mumbai and India.',
  url: 'https://chdigitalsolutions.in/blog',
  publisher: { '@id': 'https://chdigitalsolutions.in/#organization' },
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function BlogIndex() {
  const [posts, setPosts] = useState(null)

  useEffect(() => {
    Promise.all(
      Object.entries(markdownFiles).map(async ([filePath, loader]) => {
        const { attributes } = frontMatter(await loader())
        return {
          slug: `/blog/${filePath.split('/').pop().replace('.md', '')}`,
          title: attributes.title,
          description: attributes.description,
          date: String(attributes.date),
          category: attributes.category || 'Guide',
        }
      }),
    ).then((md) => {
      const all = [...md, ...JSX_POSTS].sort((a, b) => new Date(b.date) - new Date(a.date))
      setPosts(all)
    })
  }, [])

  return (
    <>
      <SEO
        title="Blog: Guides on Websites, Software & Costs | CH Digital Solutions"
        description="Practical guides on websites, custom software, ERPs, WhatsApp automation and costs for small businesses in Mumbai and India."
        canonicalPath="/blog"
        schema={blogIndexSchema}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
      />
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar />
        <main className="mx-auto max-w-[1152px] px-5 pb-24 pt-36 md:pt-40">
          <header className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Blog</p>
            <h1 className="mt-3 text-[2.25rem] leading-[1.1] sm:text-5xl">Guides from the projects we build</h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Plain answers on websites, custom software, ERPs and what they cost, for small businesses in Mumbai and across India.
            </p>
          </header>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {(posts || Array.from({ length: 4 })).map((post, i) =>
              post ? (
                <Link
                  key={post.slug}
                  to={post.slug}
                  className="group flex flex-col rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-hover)] sm:p-7"
                >
                  <span className="flex items-center justify-between text-[13px] text-[var(--text-muted)]">
                    <span>
                      <span className="font-semibold uppercase tracking-[0.1em] text-[var(--brand)]">{post.category}</span>
                      {' · '}
                      {formatDate(post.date)}
                    </span>
                    <ArrowUpRight size={18} className="transition-colors group-hover:text-[var(--brand)]" />
                  </span>
                  <h2 className="mt-3 text-xl font-semibold leading-snug transition-colors group-hover:text-[var(--brand)]">{post.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{post.description}</p>
                </Link>
              ) : (
                <div key={i} className="h-40 animate-pulse rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]" />
              ),
            )}
          </div>

          <section className="mt-20 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 text-center sm:p-10">
            <h2 className="text-2xl sm:text-3xl">Have a question we haven't answered?</h2>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-[var(--text-secondary)]">
              Message us about your project. We will tell you what to build, how long it takes and what it costs.
            </p>
            <a
              href="https://wa.me/919022863917"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--cta-bg)] px-6 text-[15px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
            >
              <MessageCircle size={18} /> WhatsApp us
            </a>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
