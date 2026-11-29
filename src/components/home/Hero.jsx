import React from 'react'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import './Hero.css'

/* ── Animation variants ── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative w-full overflow-hidden bg-[var(--bg-primary)] transition-colors"
      aria-label="Introduction"
    >
      {/* Texture: faint dot grid + one soft curve */}
      <div className="hero-dots" aria-hidden="true" />
      <svg className="hero-curve" viewBox="0 0 1440 640" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-40 520 C 360 600, 640 180, 1040 260 S 1480 120, 1520 40" />
      </svg>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid w-full max-w-[1192px] items-center gap-12 px-5 pt-28 pb-16 md:pt-36 md:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14"
      >
        {/* Copy */}
        <div>
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-secondary)]"
          >
            <span className="size-1.5 rounded-full bg-[var(--brand)]" />
            Custom software &amp; automation
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-[2.35rem] leading-[1.1] sm:text-5xl md:text-[56px] md:leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]"
          >
            Software that <span className="text-[var(--brand)]">simplifies</span> your business.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-[var(--text-secondary)]"
          >
            Custom ERPs, websites, mobile apps and automation built to run smoothly every day.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="/#contact"
              className="hero-cta-primary group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-7 text-[15px] font-medium text-[var(--cta-text)]"
            >
              Start a project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/#work"
              className="hero-cta-secondary inline-flex h-12 items-center justify-center rounded-lg border border-[var(--cta2-border)] bg-[var(--bg-card)] px-7 text-[15px] font-medium text-[var(--cta2-text)]"
            >
              View our work
            </a>
          </motion.div>
        </div>

        {/* Product visual */}
        <motion.div variants={fadeUp} className="relative">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-2">
            <img
              src="/home/web-mobile.webp"
              alt="ClassControl dashboard on laptop and phone, built by CH Digital Solutions"
              width="960"
              height="633"
              className="block h-auto w-full rounded-xl"
              fetchpriority="high"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
