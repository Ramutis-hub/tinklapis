import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { SOCIAL_LINKS } from '../utils/seo';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7h2.6l.4-3h-3V9.1c0-.9.3-1.5 1.6-1.5H16.7V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8.2v3h2.6v7h2.7z" />
    </svg>
  );
}

export function Footer() {
  const { language } = useLanguage();
  const lt = language === 'lt';

  const navLinks = [
    { to: '/apie-mane', label: lt ? 'Apie mane' : 'About me' },
    { to: '/poru-terapija', label: lt ? 'Porų terapija' : 'Couples therapy' },
    { to: '/individuali-terapija', label: lt ? 'Individuali terapija' : 'Individual therapy' },
    { to: '/artumas-ir-seksualumas', label: lt ? 'Artumas ir seksualumas' : 'Intimacy & Sexuality' },
    { to: '/tekstai', label: lt ? 'Tekstai' : 'Writing' },
    { to: '/kontaktai', label: lt ? 'Kontaktai' : 'Contact' },
  ];

  const socialLinks = [
    { href: SOCIAL_LINKS.instagram, label: lt ? 'Instagram (atsidaro naujame lange)' : 'Instagram (opens in a new tab)', Icon: InstagramIcon },
    { href: SOCIAL_LINKS.facebook, label: lt ? 'Facebook (atsidaro naujame lange)' : 'Facebook (opens in a new tab)', Icon: FacebookIcon },
  ];

  return (
    <footer className="bg-therapy-warm-900 py-10 md:py-12 border-t border-therapy-warm-700/30">
      <div className="max-w-[1240px] mx-auto px-[clamp(24px,4vw,72px)]">
        <div className="grid grid-cols-1 md:grid-cols-[38fr_27fr_35fr] gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex flex-col no-underline">
              <span className="font-serif text-xl text-therapy-warm-100 leading-tight">
                Ramutis Klimanskis
              </span>
              <span className="mt-1 text-xs text-therapy-warm-300 tracking-[0.14em] uppercase">
                {lt ? 'Psichoterapija' : 'Psychotherapy'}
              </span>
            </Link>
            <div className="mt-5 flex items-center gap-4">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-11 h-11 -m-1.5 text-therapy-warm-300 hover:text-therapy-warm-100 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-therapy-warm-300 rounded-sm"
                >
                  <Icon className="w-[22px] h-[22px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div className="md:order-2">
            <h3 className="text-[1.0625rem] md:text-[1.125rem] font-medium text-therapy-warm-100 tracking-wide mb-4">
              {lt ? 'Kontaktai' : 'Contact'}
            </h3>
            <ul className="space-y-2.5 text-[0.9375rem] md:text-base">
              <li>
                <a href="tel:+37062176092" className="text-therapy-warm-200 hover:text-therapy-warm-100 transition-colors">
                  +370 621 76092
                </a>
              </li>
              <li>
                <a
                  href="mailto:ramutis.klimanskis@gmail.com"
                  className="text-therapy-warm-200 hover:text-therapy-warm-100 transition-colors break-all"
                >
                  ramutis.klimanskis@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Liepyno+g.+11%2C+Vilnius"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-therapy-warm-200 hover:text-therapy-warm-100 transition-colors"
                >
                  {lt ? 'Liepyno g. 11, Žvėrynas, Vilnius' : 'Liepyno St. 11, Žvėrynas, Vilnius'}
                </a>
              </li>
              <li className="pt-1.5">
                <Link
                  to="/kontaktai"
                  className="text-therapy-warm-100 hover:text-white transition-colors underline underline-offset-4 decoration-therapy-warm-500"
                >
                  {lt ? 'Registruotis konsultacijai' : 'Book a consultation'} <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <nav
            aria-label={lt ? 'Poraštės navigacija' : 'Footer navigation'}
            className="md:order-1"
          >
            <h3 className="text-[1.0625rem] md:text-[1.125rem] font-medium text-therapy-warm-100 tracking-wide mb-4">
              {lt ? 'Navigacija' : 'Navigation'}
            </h3>
            <ul className="space-y-2.5 text-[15px]">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-therapy-warm-200 hover:text-therapy-warm-100 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 pt-5 border-t border-therapy-warm-700/40 text-[0.8125rem] text-therapy-warm-300">
          <span>{`© ${new Date().getFullYear()} Ramutis Klimanskis`}</span>
        </div>
      </div>
    </footer>
  );
}
