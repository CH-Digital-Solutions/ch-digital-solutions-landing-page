import React, { useState } from 'react';
import { ArrowUpRight, Mail, Phone, MessageCircle, MapPin } from 'lucide-react';

// Direct contact options: each row is a single tap to call, chat or email
const CONTACTS = [
  { icon: Phone, label: 'Call us', value: '+91 90228 63917', href: 'tel:+919022863917' },
  { icon: Phone, label: 'Call us', value: '+91 93131 08560', href: 'tel:+919313108560' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us on WhatsApp', href: 'https://wa.me/919022863917', external: true },
  { icon: Mail, label: 'Email', value: 'chdigitalsolutions2025@gmail.com', href: 'mailto:chdigitalsolutions2025@gmail.com' },
  { icon: MapPin, label: 'Visit us · Mon – Sat, 24 hours', value: '25 Gell Street, New Police Line, Agripada, Mumbai 400011', href: 'https://www.google.com/maps/search/?api=1&query=CH+Digital+Solutions+Agripada+Mumbai', external: true },
];

const SERVICES = [
  'Website',
  'E-commerce store',
  'Custom software',
  'ERP system',
  'Mobile app',
  'WhatsApp automation',
  'Something else',
];

const field = 'w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand)]';

// Enquiry form: composes the message and opens WhatsApp to our number, so an
// enquiry never depends on a mail backend. GA4 lead tracking is in main.jsx.
function EnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', service: SERVICES[0], message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Hi CH Digital Solutions, I'm ${form.name.trim()}.`,
      `I need: ${form.service}.`,
      form.message.trim() && `Details: ${form.message.trim()}`,
      `My phone: ${form.phone.trim()}`,
    ].filter(Boolean).join('\n');
    if (window.gtag) window.gtag('event', 'generate_lead', { method: 'enquiry_form', service: form.service });
    window.open(`https://wa.me/919022863917?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-6" aria-label="Project enquiry">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-[13px] text-[var(--text-muted)]">
          Your name
          <input required name="name" autoComplete="name" value={form.name} onChange={set('name')} className={field} />
        </label>
        <label className="grid gap-1.5 text-[13px] text-[var(--text-muted)]">
          Phone number
          <input required name="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={set('phone')} className={field} />
        </label>
      </div>
      <label className="grid gap-1.5 text-[13px] text-[var(--text-muted)]">
        What do you need?
        <select name="service" value={form.service} onChange={set('service')} className={field}>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="grid gap-1.5 text-[13px] text-[var(--text-muted)]">
        A few details (optional)
        <textarea name="message" rows={3} value={form.message} onChange={set('message')} className={field} />
      </label>
      <button type="submit" className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--cta-bg)] px-6 py-3 text-[15px] font-semibold text-[var(--cta-text)] hover:bg-[var(--cta-hover)] transition-colors">
        <MessageCircle size={18} /> Send enquiry on WhatsApp
      </button>
      <p className="text-[12px] text-[var(--text-muted)]">Opens WhatsApp with your message ready to send.</p>
    </form>
  );
}

function Contact() {
  return (
    <div className="w-full bg-[var(--bg-primary)] py-16 md:py-24 px-5 transition-colors duration-300">
      <div className="mx-auto grid max-w-[1152px] gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">

        {/* Invitation */}
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Contact</p>
          <h2 className="mt-3 text-[2rem] leading-[1.15] sm:text-4xl md:text-[44px] text-[var(--text-primary)]">
            Tell us about your project
          </h2>
          <p className="mt-4 max-w-md text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
            Call or message us. We&apos;ll tell you what to build, how long it takes and what it costs.
          </p>
          <EnquiryForm />
        </div>

        {/* Contact options */}
        <ul className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] divide-y divide-[var(--border-color)]">
          {CONTACTS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.value}>
                <a
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-hover)] sm:px-6 sm:py-5"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] text-[var(--text-muted)]">{item.label}</span>
                    <span className="block break-words text-[15px] font-medium text-[var(--text-primary)] sm:text-base">{item.value}</span>
                  </span>
                  <ArrowUpRight size={18} className="shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--brand)]" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default Contact;
