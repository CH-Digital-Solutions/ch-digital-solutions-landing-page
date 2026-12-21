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
        className="relative z-10 mx-auto grid w-full max-w-[1192px] items-center gap-8 px-5 pt-22 pb-14 md:pt-36 md:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14"
      >
        {/* Copy */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.h1
            variants={fadeUp}
            className="mx-auto max-w-md text-[2rem] leading-[1.15] tracking-[-0.025em] text-balance text-[var(--text-primary)] sm:max-w-xl sm:text-5xl md:text-[54px] md:leading-[1.08] lg:mx-0"
          >
            Custom software and websites that <span className="text-[var(--brand)]">simplify</span> your business.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-pretty text-[var(--text-secondary)] sm:text-base md:mt-5 md:max-w-xl md:text-lg lg:mx-0"
          >
            Custom ERPs, websites, mobile apps and automation built to run smoothly every day.
          </motion.p>

          <motion.div
            id="hero-ctas"
            variants={fadeUp}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 md:mt-8 lg:justify-start"
          >
            <a
              href="/#contact"
              className="hero-cta-primary group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--cta-bg)] px-5 text-[14.5px] font-medium text-[var(--cta-text)] sm:h-12 sm:px-7 sm:text-[15px]"
            >
              Start a project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/#work"
              className="hero-cta-secondary inline-flex h-11 items-center justify-center rounded-lg border border-[var(--cta2-border)] bg-[var(--bg-card)] px-5 text-[14.5px] font-medium text-[var(--cta2-text)] sm:h-12 sm:px-7 sm:text-[15px]"
            >
              View our work
            </a>
          </motion.div>
        </div>

        {/* Product visual: not animated, so the LCP image paints as soon as it loads */}
        <div className="relative order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-2">
            <img
              src="/home/hero-classcontrol.webp"
              alt="ClassControl dashboard on laptop and phone, built by CH Digital Solutions"
              width="1024"
              height="683"
              className="block h-auto w-full rounded-xl"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
