import React from 'react';
import { ArrowRight } from 'lucide-react';
import { openContactModal } from './ContactModal';

function Contact() {
  return (
    <div className="w-full bg-[var(--bg-primary)] py-12 md:py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">

        {/* ── CTA Banner Card (Adaptive Monochrome) ── */}
        <div className="chds-contact-banner relative w-full rounded-3xl md:rounded-[36px] overflow-hidden px-6 py-16 sm:py-20 md:py-24 text-center">

          {/* Luminous Cosmic Sphere Arcs & Lighting (SVG + Radial Gradients) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {/* Ambient specular glows */}
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-20"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)' }}
            />
            <div
              className="absolute -left-20 top-1/4 w-[500px] h-[500px] rounded-full blur-[100px] opacity-25"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 65%)' }}
            />
            <div
              className="absolute -right-20 top-1/3 w-[500px] h-[500px] rounded-full blur-[100px] opacity-20"
              style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 65%)' }}
            />

            {/* Precision SVG Curves */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1200 450"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <linearGradient id="arcGlowLeft" x1="0.2" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="40%" stopColor="#ffffff" stopOpacity="0.5" />
                  <stop offset="75%" stopColor="#ffffff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="arcGlowRight" x1="0.9" y1="0.1" x2="0.1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#ffffff" stopOpacity="0.5" />
                  <stop offset="70%" stopColor="#ffffff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="arcGlowBottom" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="25%" stopColor="#ffffff" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
                  <stop offset="75%" stopColor="#ffffff" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                <filter id="crescentBloom" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Left sphere ring arc */}
              <circle
                cx="60"
                cy="225"
                r="360"
                stroke="url(#arcGlowLeft)"
                strokeWidth="7"
                opacity="0.25"
                filter="url(#crescentBloom)"
              />
              <circle
                cx="60"
                cy="225"
                r="360"
                stroke="url(#arcGlowLeft)"
                strokeWidth="2.5"
                opacity="0.55"
                filter="url(#crescentBloom)"
              />
              <circle
                cx="60"
                cy="225"
                r="360"
                stroke="url(#arcGlowLeft)"
                strokeWidth="1.2"
                opacity="0.95"
              />

              {/* Right sphere ring arc */}
              <circle
                cx="1140"
                cy="225"
                r="360"
                stroke="url(#arcGlowRight)"
                strokeWidth="7"
                opacity="0.25"
                filter="url(#crescentBloom)"
              />
              <circle
                cx="1140"
                cy="225"
                r="360"
                stroke="url(#arcGlowRight)"
                strokeWidth="2.5"
                opacity="0.55"
                filter="url(#crescentBloom)"
              />
              <circle
                cx="1140"
                cy="225"
                r="360"
                stroke="url(#arcGlowRight)"
                strokeWidth="1.2"
                opacity="0.95"
              />

              {/* Bottom intersecting arc */}
              <ellipse
                cx="600"
                cy="480"
                rx="480"
                ry="240"
                stroke="url(#arcGlowBottom)"
                strokeWidth="3"
                opacity="0.3"
                filter="url(#crescentBloom)"
              />
              <ellipse
                cx="600"
                cy="480"
                rx="480"
                ry="240"
                stroke="url(#arcGlowBottom)"
                strokeWidth="1"
                opacity="0.6"
              />
            </svg>

            {/* Subtle top border illumination */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>

          {/* Banner Content (Relative Z-10) */}
          <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto">
            {/* Top indicator notch */}
            <div className="chds-contact-banner__notch" />

            {/* Overline label */}
            <p className="text-xs uppercase tracking-[0.24em] font-medium chds-contact-banner__overline mb-3 select-none">
              GET IN TOUCH
            </p>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight chds-contact-banner__title jakarta leading-[1.12] mb-4">
              Let&apos;s Build Something <br className="hidden sm:inline" />
              <span className="chds-contact-banner__title-accent">
                Great
              </span>{' '}
              Together
            </h2>

            {/* Subtitle */}
            <p className="chds-contact-banner__desc text-sm sm:text-base inter font-light max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10">
              Have a project in mind? We&apos;d love to hear from you and discuss how we can turn your ideas into real solutions.
            </p>

            {/* The Trigger Button */}
            <button
              type="button"
              onClick={() => openContactModal()}
              data-open-contact="true"
              className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full chds-contact-banner__btn font-semibold text-sm sm:text-base cursor-pointer transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Send a Message</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Contact;
