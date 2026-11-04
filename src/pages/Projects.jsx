import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { projects } from '../data/projectData'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import SEO from '../components/SEO'
import '../styles/Projects.css'

const FILTER_CATEGORIES = [
  'All Projects',
  'Education',
  'Custom Systems',
  'E-Commerce',
  'Business'
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects')

  // Dynamic filter matching against canonical projectData
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return projects

    const filter = activeFilter.toLowerCase()

    return projects.filter((project) => {
      const category = (project.category || '').toLowerCase()
      const name = (project.name || '').toLowerCase()
      const desc = (project.shortDesc || '').toLowerCase()

      if (filter === 'education') {
        return (
          category.includes('education') ||
          category.includes('coaching') ||
          category.includes('school') ||
          category.includes('preschool') ||
          desc.includes('students')
        )
      }

      if (filter === 'custom systems') {
        return (
          category.includes('system') ||
          category.includes('erp') ||
          category.includes('management') ||
          category.includes('automation')
        )
      }

      if (filter === 'e-commerce') {
        return (
          category.includes('commerce') ||
          category.includes('retail') ||
          desc.includes('shopping')
        )
      }

      if (filter === 'business') {
        return (
          category.includes('business') ||
          category.includes('management') ||
          category.includes('retail') ||
          category.includes('inventory') ||
          category.includes('erp') ||
          category.includes('website')
        )
      }

      return category.includes(filter)
    })
  }, [activeFilter])

  const projectsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Projects Portfolio | CH Digital Solutions",
    "description": "A closer look at the platforms, systems and digital experiences we've built.",
    "url": "https://chdigitalsolutions.in/projects",
    "publisher": {
      "@type": "Organization",
      "name": "CH Digital Solutions",
      "logo": {
        "@type": "ImageObject",
        "url": "https://chdigitalsolutions.in/ch_logo_d.webp"
      }
    },
    "hasPart": projects.map((p) => ({
      "@type": "CreativeWork",
      "name": p.name,
      "url": `https://chdigitalsolutions.in/project/${p.slug}`,
      "description": p.shortDesc
    }))
  }

  return (
    <div className="chds-projects-page">
      <SEO
        title="Our Projects & Case Studies | CH Digital Solutions"
        description="A closer look at the custom software platforms, coaching ERPs, e-commerce stores, and digital experiences built by CH Digital Solutions."
        canonicalPath="/projects"
        keywords="custom software portfolio, ERP case studies, web development projects Mumbai, CH Digital Solutions clients"
        schema={projectsSchema}
      />

      <Navbar />

      <main className="chds-projects-container">
        {/* ── Page Header ── */}
        <header className="chds-projects-header">
          <div className="chds-projects-eyebrow">SELECTED WORK</div>
          <h1 className="chds-projects-title">Projects built around real work.</h1>
          <p className="chds-projects-desc">
            A closer look at the platforms, systems and digital experiences we've built.
          </p>

          <div className="chds-projects-count-badge">
            <span className="chds-projects-count-dot" aria-hidden="true" />
            <span>
              Showing {filteredProjects.length} of {projects.length} Projects
            </span>
          </div>
        </header>

        {/* ── Filter Pills Bar ── */}
        <section
          className="chds-projects-filters-wrap"
          role="tablist"
          aria-label="Filter portfolio projects"
        >
          {FILTER_CATEGORIES.map((tab) => {
            const isActive = activeFilter === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`chds-projects-filter-btn ${
                  isActive ? 'chds-projects-filter-btn--active' : ''
                }`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            )
          })}
        </section>

        {/* ── Projects Grid ── */}
        {filteredProjects.length > 0 ? (
          <section className="chds-projects-grid" aria-label="Portfolio Projects List">
            {filteredProjects.map((project, index) => {
              // Asymmetric Bento rhythm: First item featured in 3-col layout
              const isFeatured = index === 0 && activeFilter === 'All Projects'

              return (
                <article
                  key={project.id || project.slug}
                  className={`chds-projects-card ${
                    isFeatured ? 'chds-projects-card--featured' : ''
                  }`}
                >
                  <Link
                    to={`/project/${project.slug}`}
                    className="chds-projects-card-inner"
                    aria-label={`View case study: ${project.name}`}
                  >
                    {/* Visual Mockup Frame */}
                    <div className="chds-projects-card-visual">
                      <img
                        src={project.projectDetailImage || project.coverImage}
                        alt={`${project.name} preview`}
                        className="chds-projects-card-img"
                        loading={index < 3 ? 'eager' : 'lazy'}
                      />
                    </div>

                    {/* Content Body */}
                    <div className="chds-projects-card-body">
                      <div>
                        {project.clientName && (
                          <div className="chds-projects-card-top">
                            <span className="chds-projects-card-client">
                              {project.clientName}
                            </span>
                          </div>
                        )}

                        <h2 className="chds-projects-card-title">{project.name}</h2>
                        <p className="chds-projects-card-desc">{project.shortDesc}</p>
                      </div>

                      <div>
                        {/* Tech Stack Pills */}
                        {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                          <div className="chds-projects-card-tech" aria-label="Tech Stack">
                            {project.techStack.slice(0, 4).map((tech, i) => (
                              <span key={i} className="chds-projects-card-tag">
                                {tech}
                              </span>
                            ))}
                            {project.techStack.length > 4 && (
                              <span className="chds-projects-card-tag text-neutral-500">
                                +{project.techStack.length - 4}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Action CTA */}
                        <div className="chds-projects-card-action">
                          <span className="chds-projects-card-cta">
                            <span>View Case Study</span>
                            <span className="chds-projects-card-arrow" aria-hidden="true">
                              →
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              )
            })}
          </section>
        ) : (
          <div className="chds-projects-empty">
            <h3 className="chds-projects-empty-title">No projects found</h3>
            <p className="chds-projects-empty-desc">
              No case studies matched the "{activeFilter}" filter category.
            </p>
            <button
              type="button"
              className="chds-projects-reset-btn"
              onClick={() => setActiveFilter('All Projects')}
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

