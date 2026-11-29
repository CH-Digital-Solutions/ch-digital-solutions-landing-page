import React, { useRef, useState, useEffect } from 'react';
import { Phone, Mail, ArrowRight, X, Loader2, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Programmatic helper to trigger opening the global contact modal/drawer from any page.
 * @param {string|object} [serviceOrEvent] Optional service name (e.g. 'ERP Software Development')
 */
export const openContactModal = (serviceOrEvent) => {
  const service = typeof serviceOrEvent === 'string' ? serviceOrEvent : undefined;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-contact-modal', { detail: { service } }));
  }
};

const SERVICE_ID = 'service_86kewxi';
const TEMPLATE_ID = 'template_m95s72k';
const PUBLIC_KEY = '890ar0HyIcIrep8te';

/**
 * Sends a contact form element (fields: name, phone, email, service, message) through EmailJS.
 * Shared by this modal and the inline form on the homepage.
 */
export const sendContactForm = (formElement) =>
  emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formElement, PUBLIC_KEY);

/**
 * Programmatic helper to close the global contact modal/drawer.
 */
export const closeContactModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('close-contact-modal'));
  }
};

export default function ContactModal() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Responsive breakpoint check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Listen for Escape key, body scroll lock, external trigger events, and document clicks
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleExternalOpen = (e) => {
      if (e?.detail?.service) {
        setSelectedService(e.detail.service);
      }
      setIsOpen(true);
    };

    const handleExternalClose = () => {
      setIsOpen(false);
    };

    const handleDocumentClick = (e) => {
      // Find closest anchor or button targeting contact modal
      const trigger = e.target.closest('[data-open-contact="true"], a[href="/#contact"], a[href="#contact"]');
      if (!trigger) return;

      // If it's a specific data-open-contact element
      if (trigger.getAttribute('data-open-contact') === 'true') {
        e.preventDefault();
        const svc = trigger.getAttribute('data-service') || '';
        if (svc) setSelectedService(svc);
        setIsOpen(true);
        return;
      }

      // If clicked from a non-home page, intercept /#contact to open modal instead of jumping/navigating away
      if (window.location.pathname !== '/' && (trigger.getAttribute('href') === '/#contact' || trigger.getAttribute('href') === '#contact')) {
        e.preventDefault();
        setIsOpen(true);
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    window.addEventListener('open-contact-modal', handleExternalOpen);
    window.addEventListener('close-contact-modal', handleExternalClose);
    document.addEventListener('click', handleDocumentClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-contact-modal', handleExternalOpen);
      window.removeEventListener('close-contact-modal', handleExternalClose);
      document.removeEventListener('click', handleDocumentClick);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus('sending');

    sendContactForm(formRef.current)
      .then(() => {
        setStatus('success');
        if (formRef.current) formRef.current.reset();
        setSelectedService('');
        setTimeout(() => {
          setStatus('');
        }, 4000);
      })
      .catch(() => {
        setStatus('error');
        setTimeout(() => {
          setStatus('');
        }, 4000);
      });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[var(--backdrop-blur-overlay)] backdrop-blur-md cursor-pointer"
          />

          {/* ── DESKTOP MODAL (>= 768px) ── */}
          {!isMobile && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-3xl overflow-hidden flex flex-row text-[var(--text-primary)] mx-4 shadow-none"
            >
              {/* Close Button top-right */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-[var(--bg-hover)] hover:bg-[var(--border-subtle)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Panel: Contact Info & Value Prop */}
              <div className="w-5/12 bg-[var(--bg-secondary)] p-8 lg:p-9 border-r border-[var(--border-subtle)] flex flex-col justify-between relative overflow-hidden">
                {/* Subtle decorative glow */}
                <div
                  className="absolute -top-16 -left-16 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, var(--glow-ambient) 0%, transparent 70%)' }}
                />

                <div>
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-semibold mb-5">
                    <Sparkles className="w-3 h-3 text-[var(--text-primary)]" />
                    <span>CH Digital Solutions</span>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold jakarta text-[var(--text-primary)] mb-3">
                    Get in Touch
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm inter font-light leading-relaxed mb-8">
                    Have a project in mind? We&apos;d love to hear from you and discuss how we can turn your ideas into real solutions.
                  </p>

                  {/* Contact Methods */}
                  <div className="flex flex-col gap-4">
                    {/* Phone */}
                    <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] transition-all">
                      <div className="w-11 h-11 rounded-xl bg-[var(--card-icon-bg)] flex items-center justify-center text-[var(--text-primary)] shrink-0">
                        <Phone className="w-5 h-5 text-[var(--text-primary)]" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] inter font-medium">PHONE</span>
                        <div className="text-sm inter text-[var(--text-primary)] font-medium mt-0.5">
                          <a href="tel:9022863917" className="hover:text-[var(--text-secondary)] transition-colors">9022863917</a>
                          <span className="mx-1 text-[var(--text-muted)]">|</span>
                          <a href="tel:9313108560" className="hover:text-[var(--text-secondary)] transition-colors">9313108560</a>
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] transition-all">
                      <div className="w-11 h-11 rounded-xl bg-[var(--card-icon-bg)] flex items-center justify-center text-[var(--text-primary)] shrink-0">
                        <Mail className="w-5 h-5 text-[var(--text-primary)]" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] inter font-medium">EMAIL</span>
                        <a
                          href="mailto:chdigitalsolutions2025@gmail.com"
                          className="text-sm inter text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors truncate font-medium mt-0.5"
                        >
                          chdigitalsolutions2025@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust footer note */}
                <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col gap-1.5 text-xs text-[var(--text-muted)] inter">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Replies typically within 2 hours</span>
                  </div>
                  <span className="text-[var(--text-muted)] text-[11px]">Free architectural roadmap &amp; project estimate</span>
                </div>
              </div>

              {/* Right Panel: The Message Form */}
              <div className="w-7/12 p-8 lg:p-9 flex flex-col justify-between overflow-y-auto max-h-[92vh] bg-[var(--bg-elevated)]">
                <div>
                  <h4 className="text-xl font-bold jakarta text-[var(--text-primary)] mb-1.5">
                    Send us a Message
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] inter mb-6">
                    Tell us about your project requirements and we will craft the right strategy.
                  </p>

                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                    {/* Name + Phone */}
                    <div className="grid grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1.5 font-medium">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="John Doe"
                          className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1.5 font-medium">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="+91 98765 43210"
                          className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)] transition-all"
                        />
                      </div>
                    </div>

                    {/* Email + Service */}
                    <div className="grid grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1.5 font-medium">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1.5 font-medium">
                          Select Service *
                        </label>
                        <select
                          name="service"
                          required
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] text-base focus:outline-none focus:border-[var(--input-focus-border)] cursor-pointer transition-all"
                        >
                          <option value="" disabled className="bg-[var(--select-option-bg)] text-[var(--text-muted)]">
                            Select Service
                          </option>
                          <option value="ERP Software Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">ERP Software Development</option>
                          <option value="Custom Software Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Custom Software Development</option>
                          <option value="Website Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Website Development</option>
                          <option value="Ecommerce Website Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Ecommerce Website Development</option>
                          <option value="Mobile App Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Mobile App Development</option>
                          <option value="WhatsApp Automation" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">WhatsApp Automation</option>
                          <option value="AI Calling Agent" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">AI Calling Agent</option>
                          <option value="Others" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Others</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1.5 font-medium">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows="4"
                        placeholder="Tell us about your project requirements, goals, or timeline..."
                        className="w-full p-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)] resize-none transition-all"
                      />
                    </div>

                    {/* Status Alerts */}
                    {status === 'success' && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs sm:text-sm inter">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Message sent successfully! We will get in touch shortly.</span>
                      </div>
                    )}
                    {status === 'error' && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs sm:text-sm inter">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Failed to send. Please try again or reach out directly via phone/email.</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full h-12 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-text)] font-semibold text-sm cursor-pointer hover:bg-[var(--cta-hover)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.99]"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── MOBILE DRAWER (< 768px) ── */}
          {isMobile && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, { offset, velocity }) => {
                if (offset.y > 100 || velocity.y > 400) {
                  setIsOpen(false);
                }
              }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] flex flex-col bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] rounded-t-[28px] text-[var(--text-primary)] overflow-hidden shadow-none"
            >
              {/* Drag pill handle */}
              <div className="w-12 h-1.5 bg-[var(--border-hover)] rounded-full mx-auto mt-3 mb-2 shrink-0 cursor-grab active:cursor-grabbing" />

              {/* Drawer Header */}
              <div className="px-5 pb-3 flex items-center justify-between border-b border-[var(--border-subtle)] shrink-0">
                <div>
                  <h3 className="text-lg font-bold jakarta text-[var(--text-primary)]">Send us a Message</h3>
                  <p className="text-xs text-[var(--text-secondary)] inter">We&apos;d love to hear from you.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-[var(--bg-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Call & Email Chips */}
              <div className="px-5 py-2.5 flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] shrink-0 overflow-x-auto">
                <a
                  href="tel:9022863917"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] active:bg-[var(--bg-hover)] shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                  <span>Call Us</span>
                </a>
                <a
                  href="mailto:chdigitalsolutions2025@gmail.com"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] active:bg-[var(--bg-hover)] shrink-0"
                >
                  <Mail className="w-3.5 h-3.5 text-[var(--text-primary)]" />
                  <span>Email Us</span>
                </a>
                <span className="text-[11px] text-[var(--text-muted)] pl-1 shrink-0">⚡ 2hr turnaround</span>
              </div>

              {/* Drawer Scrollable Form Body */}
              <div className="overflow-y-auto px-5 pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] flex-1 space-y-4">
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-3.5">
                  {/* Name */}
                  <div>
                    <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1 font-medium">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your Name"
                      className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1 font-medium">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Phone Number"
                      className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)]"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Email Address"
                      className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)]"
                    />
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1 font-medium">
                      Select Service *
                    </label>
                    <select
                      name="service"
                      required
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] text-base focus:outline-none focus:border-[var(--input-focus-border)] cursor-pointer"
                    >
                      <option value="" disabled className="bg-[var(--select-option-bg)] text-[var(--text-muted)]">
                        Select Service
                      </option>
                      <option value="ERP Software Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">ERP Software Development</option>
                      <option value="Custom Software Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Custom Software Development</option>
                      <option value="Website Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Website Development</option>
                      <option value="Ecommerce Website Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Ecommerce Website Development</option>
                      <option value="Mobile App Development" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Mobile App Development</option>
                      <option value="WhatsApp Automation" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">WhatsApp Automation</option>
                      <option value="AI Calling Agent" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">AI Calling Agent</option>
                      <option value="Others" className="bg-[var(--select-option-bg)] text-[var(--text-primary)]">Others</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[11px] inter uppercase tracking-wider text-[var(--text-muted)] mb-1 font-medium">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      placeholder="Tell us about your project..."
                      className="w-full p-3.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] placeholder:text-[var(--input-placeholder)] text-base focus:outline-none focus:border-[var(--input-focus-border)] resize-none"
                    />
                  </div>

                  {/* Status Alerts */}
                  {status === 'success' && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs inter">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Message sent successfully! We will get in touch shortly.</span>
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs inter">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Failed to send. Please try again or reach out directly.</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full h-12 rounded-full bg-[var(--cta-bg)] text-[var(--cta-text)] font-semibold text-base cursor-pointer active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          )}

        </div>
      )}
    </AnimatePresence>
  );
}

