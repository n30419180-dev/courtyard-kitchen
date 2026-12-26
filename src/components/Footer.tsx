import { useState } from 'react';
import { BRAND_INFO } from '../data/restaurantData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_PLACEHOLDERS = ['Instagram', 'Facebook', 'WhatsApp'];

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  return (
    <footer className="border-t border-[#292820]/10 bg-[#344B35] pb-24 pt-14 text-[#F6F0E5] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-xl font-semibold tracking-[0.06em] text-white"
            >
              {BRAND_INFO.name}
            </a>
            <p className="mt-3 text-base text-[#F6F0E5]">{BRAND_INFO.tagline}</p>
            <div className="mt-4 h-[2px] w-10 bg-[#D5AE64]" aria-hidden="true" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F6F0E5]/92">
              Contemporary Indian dining concept created for portfolio showcase purposes. All
              details shown are illustrative placeholders.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D5AE64]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 text-[#F6F0E5]/95 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D5AE64]">
              Illustrative Contact
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#F6F0E5]/95">
              <div>
                <dt className="sr-only">Phone</dt>
                <dd className="tabular-nums">{BRAND_INFO.illustrativePhone}</dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>{BRAND_INFO.illustrativeEmail}</dd>
              </div>
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{BRAND_INFO.illustrativeAddress}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D5AE64]">
                Social Placeholders
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm">
                {SOCIAL_PLACEHOLDERS.map((network) => (
                  <button
                    key={network}
                    type="button"
                    onClick={() =>
                      setSocialNotice(
                        `${network} profile link is a placeholder. Connect your official restaurant account before publishing.`
                      )
                    }
                    className="min-h-[40px] text-[#F6F0E5] underline decoration-[#D5AE64]/75 underline-offset-4 transition-colors hover:text-white cursor-pointer"
                  >
                    {network}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p role="status" className="mt-2 text-sm leading-relaxed text-[#F6F0E5]/95">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Studio Credit */}
        <div className="mt-12 flex flex-col justify-between gap-2.5 border-t border-[#F6F0E5]/20 pt-6 text-sm leading-relaxed text-[#F6F0E5]/92 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} The Courtyard Kitchen (Illustrative Concept). All rights reserved.</p>
          <p>{BRAND_INFO.studioCredit}</p>
        </div>
      </div>
    </footer>
  );
}
