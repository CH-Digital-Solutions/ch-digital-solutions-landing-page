import React from 'react';
import { ArrowUpRight, Mail, Phone, MessageCircle } from 'lucide-react';

// Direct contact options: each row is a single tap to call, chat or email
const CONTACTS = [
  { icon: Phone, label: 'Call us', value: '+91 90228 63917', href: 'tel:+919022863917' },
  { icon: Phone, label: 'Call us', value: '+91 93131 08560', href: 'tel:+919313108560' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us on WhatsApp', href: 'https://wa.me/919022863917', external: true },
  { icon: Mail, label: 'Email', value: 'chdigitalsolutions2025@gmail.com', href: 'mailto:chdigitalsolutions2025@gmail.com' },
];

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
                    <span className="block break-all text-[15px] font-medium text-[var(--text-primary)] sm:text-base">{item.value}</span>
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
