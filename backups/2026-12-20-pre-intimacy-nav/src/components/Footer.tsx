import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';

export function Footer() {
  const { language } = useLanguage();
  const t = useTranslations(language);

  const links = [
    { to: '/apie-mane', label: language === 'lt' ? 'Apie mane' : 'About me' },
    { to: '/poru-terapija', label: language === 'lt' ? 'Porų terapija' : 'Couples therapy' },
    { to: '/individuali-terapija', label: language === 'lt' ? 'Individuali terapija' : 'Individual therapy' },
    { to: '/artumas-ir-seksualumas', label: language === 'lt' ? 'Artumas ir seksualumas' : 'Intimacy & Sexuality' },
    { to: '/tekstai', label: language === 'lt' ? 'Tekstai' : 'Writing' },
    { to: '/kontaktai', label: language === 'lt' ? 'Kontaktai' : 'Contact' },
  ];

  return (
    <footer className="bg-therapy-warm-900 py-10 md:py-12 border-t border-therapy-warm-700/30">
      <div className="container max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <Link to="/" className="inline-flex flex-col no-underline">
              <span className="font-serif text-xl text-therapy-warm-100 leading-tight">
                Ramutis Klimanskis
              </span>
              <span className="mt-1 text-xs text-therapy-warm-300 tracking-[0.14em] uppercase">
                {language === 'lt' ? 'Psichoterapeutas' : 'Psychotherapist'}
              </span>
            </Link>
            <p className="mt-4 text-sm text-therapy-warm-300 leading-relaxed">
              {language === 'lt'
                ? 'Individuali psichoterapija ir porų terapija'
                : 'Individual psychotherapy and couples therapy'}
              <br />
              {language === 'lt' ? 'Vilnius · Nuotolinės konsultacijos' : 'Vilnius · Online consultations'}
            </p>
          </div>

          <nav aria-label={language === 'lt' ? 'Poraštės navigacija' : 'Footer navigation'} className="flex max-w-xl flex-wrap gap-x-5 gap-y-2 md:justify-end">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-therapy-warm-300 hover:text-therapy-warm-100 transition-colors min-h-[44px] inline-flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-5 border-t border-therapy-warm-700/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-therapy-warm-400">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}
