import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

export function Footer() {
  const { language } = useLanguage();
  const lt = language === 'lt';

  const navLinks = [
    { to: '/apie-mane', label: lt ? 'Apie mane' : 'About me' },
    { to: '/poru-terapija', label: lt ? 'Porų terapija' : 'Couples therapy' },
    { to: '/individuali-terapija', label: lt ? 'Individuali terapija' : 'Individual therapy' },
    { to: '/artumas-ir-seksualumas', label: lt ? 'Artumas ir seksualumas' : 'Intimacy & Sexuality' },
    { to: '/tekstai', label: lt ? 'Tekstai' : 'Writing' },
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
                {lt ? 'Psichoterapeutas' : 'Psychotherapist'}
              </span>
            </Link>
            <p className="mt-4 text-[15px] text-therapy-warm-300 leading-relaxed">
              {lt
                ? 'Individuali psichoterapija ir porų terapija'
                : 'Individual psychotherapy and couples therapy'}
              <br />
              {lt ? 'Vilnius · Nuotolinės konsultacijos' : 'Vilnius · Online consultations'}
            </p>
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
