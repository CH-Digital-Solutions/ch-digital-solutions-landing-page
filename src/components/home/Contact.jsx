import React, { useState } from 'react';
import { ArrowUpRight, Mail, Phone, MessageCircle, MapPin } from 'lucide-react';

const WHATSAPP = '919022863917';

// Both numbers sit in one row; each number is its own tap-to-call link.
const PHONES = [
  { value: '+91 90228 63917', href: 'tel:+919022863917' },
  { value: '+91 93131 08560', href: 'tel:+919313108560' },
];

// Single-link contact rows: one tap to chat, email or open the map
const CONTACTS = [
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us on WhatsApp', href: `https://wa.me/${WHATSAPP}`, external: true },
  { icon: Mail, label: 'Email', value: <>chdigitalsolutions2025<wbr />@gmail.com</>, href: 'mailto:chdigitalsolutions2025@gmail.com' },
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

const label = 'text-[13px] font-medium text-[var(--text-secondary)]';
const field = 'w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-soft)]';
const iconBox = 'inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]';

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
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Project enquiry"
      className="flex flex-col gap-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-7"
    >
      <div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Send us an enquiry</h3>
        <p className="mt-1 text-sm text-[var(--text-muted)]">Takes less than a minute.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className={label}>Your name</span>
          <input required name="name" autoComplete="name" placeholder="Full name" value={form.name} onChange={set('name')} className={`${field} h-12`} />
        </label>
        <label className="grid gap-1.5">
          <span className={label}>Phone number</span>
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            minLength={10}
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={set('phone')}
            className={`${field} h-12`}
          />
        </label>
      </div>

      {/* Service picker as tap-friendly chips instead of a dropdown */}
      <fieldset>
        <legend className={`${label} mb-2`}>What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((s) => {
            const on = form.service === s;
            return (
              <label
                key={s}
                className={`inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--brand)] ${
                  on
                    ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] font-semibold text-[var(--cta-text)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]'
                }`}
              >
                <input type="radio" name="service" value={s} checked={on} onChange={set('service')} className="sr-only" />
                {s}
              </label>
            );
          })}
        </div>
      </fieldset>

      <label className="grid gap-1.5">
        <span className={label}>
          A few details <span className="font-normal text-[var(--text-muted)]">(optional)</span>
        </span>
        <textarea
          name="message"
          rows={3}
          placeholder="What should it do? Any deadline or budget in mind?"
          value={form.message}
          onChange={set('message')}
          className={`${field} resize-y py-3`}
        />
      </label>

      <div>
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--cta-bg)] px-6 text-[15px] font-semibold text-[var(--cta-text)] transition-colors hover:bg-[var(--cta-hover)]"
        >
          <MessageCircle size={18} /> Send enquiry on WhatsApp
        </button>
        <p className="mt-2.5 text-center text-[12px] text-[var(--text-muted)]">
          Opens WhatsApp with your message ready. Nothing is sent until you tap send.
        </p>
      </div>
    </form>
  );
}

function ContactRow({ icon, label: rowLabel, children }) {
  const Icon = icon;
  return (
    <>
      <span className={iconBox}><Icon size={19} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-[var(--text-muted)]">{rowLabel}</span>
        {children}
      </span>
    </>
  );
}

function Contact() {
  return (
    <div className="w-full bg-[var(--bg-primary)] py-16 md:py-24 px-5 transition-colors duration-300">
      <div className="mx-auto max-w-[1152px]">

        {/* Invitation */}
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Contact</p>
          <h2 className="mt-3 text-[2rem] leading-[1.15] sm:text-4xl md:text-[44px] text-[var(--text-primary)]">
            Tell us about your project
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
            Call or message us. We&apos;ll tell you what to build, how long it takes and what it costs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-8">
          <EnquiryForm />

          {/* Contact options */}
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]">
            <div className="px-5 pt-5 sm:px-6 sm:pt-6">
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">Prefer to talk?</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">Call, chat or visit our office.</p>
            </div>
            <ul className="mt-3 divide-y divide-[var(--border-color)]">
              {/* Phones: one row, each number its own link */}
              <li className="flex items-center gap-4 px-5 py-4 sm:px-6">
                <ContactRow icon={Phone} label="Call us">
                  {/* The slash stays with the second number, so a wrap on narrow phones reads "/ +91 …" */}
                  <span className="flex flex-wrap items-center gap-x-2 text-[15px] font-medium text-[var(--text-primary)] sm:text-base">
                    {PHONES.map((p, i) => (
                      <span key={p.href} className="inline-flex items-center gap-2 whitespace-nowrap">
                        {i > 0 && <span aria-hidden="true" className="text-[var(--text-muted)]">/</span>}
                        <a href={p.href} className="inline-flex min-h-9 items-center underline-offset-4 hover:text-[var(--brand)] hover:underline">
                          {p.value}
                        </a>
                      </span>
                    ))}
                  </span>
                </ContactRow>
              </li>

              {CONTACTS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-hover)] sm:px-6"
                  >
                    <ContactRow icon={item.icon} label={item.label}>
                      <span className="block break-words text-[15px] font-medium text-[var(--text-primary)] sm:text-base">{item.value}</span>
                    </ContactRow>
                    <ArrowUpRight size={18} className="shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--brand)]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
