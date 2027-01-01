import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Quote, Clock, Users, Building2, X, ChevronDown, MessageCircle } from 'lucide-react'
import { projects } from '../data/projectData'
import { caseStudyDetails } from '../data/caseStudyDetails'
import { whatsapp } from '../components/service/contact'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'

// The service pages this project is proof for.
const RELATED_SERVICE = {
    'zevika': [['/inventory-billing-software-development', 'Inventory & billing software'], ['/erp-software-for-manufacturers-mumbai', 'Software for manufacturers']],
    'stms': [['/job-work-management-software', 'Job work & stock tracking software'], ['/erp-software-for-manufacturers-mumbai', 'Software for manufacturers']],
    'glamique-by-st': [['/salon-booking-website-development', 'Salon & beauty booking websites']],
    'muntazar-classes': [['/website-for-coaching-classes', 'Websites for coaching classes']],
    'chhota-school': [['/school-website-development', 'School & preschool websites']],
    'mindseeds-tutorials': [['/erp-software-development-mumbai', 'ERP software development']],
    'dreamers-classes': [['/erp-software-development-mumbai', 'ERP software development']],
    'bloomtale': [['/ecommerce-website-development-mumbai', 'E-commerce website development'], ['/how-to-build-ecommerce-website', 'How to build an online store']],
    'zevika-ecommerce': [['/ecommerce-website-development-mumbai', 'E-commerce website development'], ['/how-to-build-ecommerce-website', 'How to build an online store']],
}
import SEO from '../components/SEO'


function ProjectDetail() {
    const { slug } = useParams()
    const project = projects.find(p => p.slug === slug)
    const [showAllScreenshots, setShowAllScreenshots] = useState(false)
    const [zoomedImage, setZoomedImage] = useState(null)

    if (!project) {
        return (
            <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-primary)] jakarta">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                    <Link to="/" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors underline">← Back to Home</Link>
                </div>
            </div>
        )
    }

    const details = caseStudyDetails[project.slug]
    const url = `https://chdigitalsolutions.in/project/${project.slug}`

    const visibleScreenshots = showAllScreenshots
        ? project.screenshots
        : project.screenshots.slice(0, 3)

    const projectSchema = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": project.name,
        "alternativeHeadline": details.subtitle,
        "url": url,
        "creator": { "@id": "https://chdigitalsolutions.in/#organization" },
        "publisher": { "@id": "https://chdigitalsolutions.in/#organization" },
        "description": details.description,
        "image": `https://chdigitalsolutions.in${encodeURI(project.projectDetailImage)}`,
        "genre": project.category
    };

    return (
        <div className="bg-[var(--bg-primary)] min-h-screen">
            <SEO
                title={details.title}
                description={details.description}
                keywords={`${project.name}, ${project.category}, portfolio project, custom system development, CH Digital Solutions`}
                canonicalPath={`/project/${project.slug}`}
                ogImage={encodeURI(project.projectDetailImage)}
                schema={projectSchema}
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Projects', path: '/projects' },
                    { name: project.name, path: `/project/${project.slug}` },
                ]}
            />
            <Navbar />

            {/* Zoom Overlay */}
            {zoomedImage && (
                <div
                    className="fixed inset-0 bg-[var(--zoom-overlay)] z-50 flex items-center justify-center p-4 cursor-pointer"
                    onClick={() => setZoomedImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        onClick={() => setZoomedImage(null)}
                    >
                        <X className="w-8 h-8" />
                    </button>
                    <img loading="lazy"
                        src={zoomedImage}
                        className="max-w-full max-h-[90vh] object-contain rounded-xl"
                        alt="Screenshot preview"
                    />
                </div>
            )}

            {/* Back Button */}
            <div className="pt-20 md:pt-32 px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto">
                <Link to="/#work" className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-sm inter transition-colors mb-6 md:mb-8">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Projects
                </Link>
            </div>

            {/* Hero Section */}
            <div className="px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto pb-8 md:pb-14">
                {/* Mobile Project Image */}
                <div className="lg:hidden mb-6">
                    <div className="w-full h-48 sm:h-56 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] overflow-hidden">
                        <img fetchPriority="high"
                            src={project.projectDetailImage}
                            className="w-full h-full object-cover"
                            alt={`${project.name} on a computer, tablet and phone`}
                        />
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-stretch gap-8">

                    {/* Left: Project Image (Desktop Only) */}
                    <div className="hidden lg:flex shrink-0 self-stretch">
                        <div className="w-56 xl:w-100 xl:h-81 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] overflow-hidden flex items-center justify-center">
                            <img fetchPriority="high"
                                src={project.projectDetailImage}
                                className="w-full h-full object-cover rounded-2xl"
                                alt={`${project.name} on a computer, tablet and phone`}
                            />
                        </div>
                    </div>

                    {/* Right: Project Info */}
                    <div className="flex-1 lg:ml-12">


                        {/* Project Name */}
                        <h1 className="text-[var(--text-primary)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold jakarta leading-tight">
                            {project.name}
                        </h1>
                        <p className="mt-3 max-w-xl text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">{details.subtitle}</p>

                        {/* Meta Info Row */}
                        <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-10 mt-5 md:mt-8">
                            <div className="flex items-center gap-2.5">
                                <Building2 className="w-4 h-4 text-[var(--text-muted)]" />
                                <div>
                                    <div className="text-[11px] inter text-[var(--text-muted)] uppercase tracking-wider">Client</div>
                                    <div className="text-sm inter text-[var(--text-secondary)]">{project.clientName}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Clock className="w-4 h-4 text-[var(--text-muted)]" />
                                <div>
                                    <div className="text-[11px] inter text-[var(--text-muted)] uppercase tracking-wider">Duration</div>
                                    <div className="text-sm inter text-[var(--text-secondary)]">{project.duration}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Users className="w-4 h-4 text-[var(--text-muted)]" />
                                <div>
                                    <div className="text-[11px] inter text-[var(--text-muted)] uppercase tracking-wider">Team</div>
                                    <div className="text-sm inter text-[var(--text-secondary)]">{project.teamSize}</div>
                                </div>
                            </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2 mt-6">
                            {project.techStack.map((tech, i) => (
                                <span key={i} className="text-xs inter text-[var(--tag-text)] bg-[var(--tag-bg)] border border-[var(--tag-border)] px-3 py-1.5 rounded-lg">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* View Live Button */}
                        {!project.hideLink && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex sm:inline-flex items-center justify-center gap-2 mt-6 md:mt-8 bg-[var(--cta-bg)] text-[var(--cta-text)] h-12 sm:h-12 px-7 rounded-xl text-sm inter font-semibold hover:bg-[var(--cta-hover)] transition-all">
                                <ExternalLink className="w-4 h-4" />
                                View Live Demo
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="bg-[var(--divider-color)] w-full h-[0.5px]"></div>

            {/* Project Intro */}
            <div className="px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto py-10 md:py-16">
                <h2 className="text-[var(--text-primary)] text-xl sm:text-2xl md:text-3xl font-bold jakarta mb-4 md:mb-5">About the Project</h2>
                <p className="text-[var(--text-secondary)] text-base inter leading-7 md:leading-8 max-w-3xl">
                    {project.intro}
                </p>
            </div>

            {/* Divider */}
            <div className="bg-[var(--divider-color)] w-full h-[0.5px]"></div>

            {/* Screenshots Gallery */}
            {project.screenshots && project.screenshots.length > 0 && (
                <div className="px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto py-10 md:py-16">
                    <h2 className="text-[var(--text-primary)] text-xl sm:text-2xl md:text-3xl font-bold jakarta mb-5 md:mb-8">Project Overview</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
                        {visibleScreenshots.map((img, i) => (
                            <div
                                key={i}
                                className="relative rounded-xl md:rounded-2xl overflow-hidden border border-[var(--border-color)] cursor-pointer group"
                                onClick={() => setZoomedImage(img)}
                            >
                                <img
                                    src={img}
                                    loading="lazy"
                                    className="w-full h-48 sm:h-48 md:h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                                    alt={`${project.name}: ${details.shots[i]}`}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                    <span className="text-white text-sm inter font-medium opacity-0 group-hover:opacity-100 transition-opacity">Click to zoom</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Show More Button */}
                    {project.screenshots.length > 3 && !showAllScreenshots && (
                        <div className="flex justify-center mt-6">
                            <button
                                onClick={() => setShowAllScreenshots(true)}
                                className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm inter border border-[var(--border-color)] hover:border-[var(--border-hover)] px-6 py-2.5 rounded-xl transition-all cursor-pointer"
                            >
                                Show All ({project.screenshots.length - 3} more)
                                <ChevronDown className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                    {showAllScreenshots && (
                        <div className="flex justify-center mt-6">
                            <button
                                onClick={() => setShowAllScreenshots(false)}
                                className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm inter border border-[var(--border-color)] hover:border-[var(--border-hover)] px-6 py-2.5 rounded-xl transition-all cursor-pointer"
                            >
                                Show Less
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Divider */}
            <div className="bg-[var(--divider-color)] w-full h-[0.5px]"></div>

            {/* What the finished project does */}
            <div className="px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto py-10 md:py-16">
                <h2 className="text-[var(--text-primary)] text-xl sm:text-2xl md:text-3xl font-bold jakarta mb-5 md:mb-8">What it does</h2>
                <dl className="divide-y divide-[var(--border-medium)] border-y border-[var(--border-medium)]">
                    {details.features.map(([name, text]) => (
                        <div key={name} className="grid gap-x-10 gap-y-1.5 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]">
                            <dt className="text-lg leading-snug font-semibold text-[var(--text-primary)]">{name}</dt>
                            <dd className="text-base leading-relaxed text-[var(--text-secondary)]">{text}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Divider */}
            <div className="bg-[var(--divider-color)] w-full h-[0.5px]"></div>

            {/* Problem & Solution */}
            <div className="px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto py-10 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

                    {/* Problem */}
                    <div>
                        <div className="flex items-center gap-3 mb-4 md:mb-5">
                            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-red-500/15 flex items-center justify-center">
                                <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-red-400"></div>
                            </div>
                            <h3 className="text-[var(--text-primary)] text-base sm:text-lg md:text-xl font-semibold jakarta">The Challenge</h3>
                        </div>
                        <p className="text-[var(--text-muted)] text-base inter leading-7">
                            {project.problem}
                        </p>
                    </div>

                    {/* Solution */}
                    <div>
                        <div className="flex items-center gap-3 mb-4 md:mb-5">
                            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                                <div className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-emerald-400"></div>
                            </div>
                            <h3 className="text-[var(--text-primary)] text-base sm:text-lg md:text-xl font-semibold jakarta">Our Solution</h3>
                        </div>
                        <p className="text-[var(--text-muted)] text-base inter leading-7">
                            {project.solution}
                        </p>
                        {RELATED_SERVICE[project.slug] && (
                            <p className="mt-4 text-[13px] sm:text-sm inter text-[var(--text-muted)]">
                                Related:{' '}
                                {RELATED_SERVICE[project.slug].map(([to, label], n) => (
                                    <React.Fragment key={to}>
                                        {n > 0 && ', '}
                                        <Link to={to} className="font-medium text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--brand)]">{label}</Link>
                                    </React.Fragment>
                                ))}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="bg-[var(--divider-color)] w-full h-[0.5px]"></div>

            {/* Client Testimonial */}
            <div className="px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto py-10 md:py-20 pb-14 md:pb-28">
                <h2 className="text-[var(--text-primary)] text-lg sm:text-2xl md:text-3xl font-bold jakarta mb-2 md:mb-3 text-center">What Our Client Says</h2>
                <p className="text-[var(--text-muted)] text-xs sm:text-sm inter font-light text-center mb-7 md:mb-10">The results speak for themselves</p>

                <div className="relative w-full">
                    {/* Soft glow behind card */}
                    <div className="absolute -inset-1 testimonial-glow-bg rounded-2xl md:rounded-[2rem] blur-xl"></div>

                    {/* Card */}
                    <div className="relative overflow-hidden rounded-2xl md:rounded-3xl border border-[var(--testi-card-border)] testimonial-card-bg">

                        {/* Subtle top gradient accent line */}
                        <div className="absolute top-0 left-0 right-0 h-[1px] testi-accent-line"></div>

                        <div className="p-5 sm:p-10 md:p-12">
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">

                                {/* Left: Large Classic Quote Icon */}
                                <div className="shrink-0 pt-0 sm:pt-1">
                                    <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center quote-icon-bg">
                                        <Quote className="w-5 h-5 sm:w-8 sm:h-8 text-[var(--testi-quote-icon)]" />
                                    </div>
                                </div>

                                {/* Right: Content */}
                                <div className="flex-1">
                                    {/* Quote Text */}
                                    <p className="text-[var(--text-secondary)] text-[13px] sm:text-lg md:text-xl inter font-light leading-6 sm:leading-8 md:leading-9 italic text-justify">
                                        {project.testimonial.quote}
                                    </p>

                                    {/* Thin divider */}
                                    <div className="w-12 sm:w-16 h-[1px] testi-divider-line mt-5 sm:mt-8 mb-4 sm:mb-6"></div>

                                    {/* Author Row with Logo */}
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[var(--testi-author-border)] overflow-hidden flex items-center justify-center shrink-0 author-avatar-bg">
                                            <img loading="lazy"
                                                src={project.testimonial.logo}
                                                className="w-full h-full object-cover"
                                                alt={project.testimonial.author}
                                            />
                                        </div>
                                        <div>
                                            <div className="text-[var(--text-primary)] text-xs sm:text-sm font-semibold inter tracking-wide">{project.testimonial.author}</div>
                                            <div className="text-[var(--text-muted)] text-[11px] sm:text-xs inter mt-0.5">{project.testimonial.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Next step */}
            <div className="px-5 sm:px-8 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto pb-16 md:pb-28">
                <div className="rounded-[20px] bg-[var(--bg-secondary)] px-6 py-10 md:px-12 md:py-14">
                    <h2 className="text-2xl md:text-4xl text-[var(--text-primary)]">Need something like this?</h2>
                    <p className="mt-3 max-w-[52ch] text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
                        Tell us how your business works today. You get a fixed price and a date in writing before any work starts.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <a
                            href={whatsapp(`Hi, I saw the ${project.name} project. I need something similar for my business: `)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-6 text-[15px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
                        >
                            <MessageCircle size={18} aria-hidden="true" /> Get a quote on WhatsApp
                        </a>
                        <Link to="/projects" className="inline-flex min-h-11 items-center font-semibold text-[var(--text-primary)] underline underline-offset-4">See all projects</Link>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    )
}

export default ProjectDetail
