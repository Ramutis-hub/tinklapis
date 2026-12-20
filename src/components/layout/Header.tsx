import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../../hooks/useLanguage';
import { useTranslations } from '../../translations';
import { motion } from 'framer-motion';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, changeLanguage } = useLanguage();
  const t = useTranslations(language);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/apie-mane', label: language === 'lt' ? 'Apie mane' : 'About' },
    { to: '/poru-terapija', label: language === 'lt' ? 'Porų terapija' : 'Couples Therapy' },
    { to: '/individuali-terapija', label: language === 'lt' ? 'Individuali terapija' : 'Individual Therapy' },
    { to: '/artumas-ir-seksualumas', label: language === 'lt' ? 'Artumas ir seksualumas' : 'Intimacy & Sexuality' },
    { to: '/tekstai', label: language === 'lt' ? 'Tekstai' : 'Writing' },
    { to: '/kontaktai', label: language === 'lt' ? 'Kontaktai' : 'Contact' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname === path;

  return (
    <motion.header
      className={`sticky top-0 z-50 safe-area-inset transition-all duration-300
        bg-therapy-warm-50 border-b border-therapy-warm-200`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <nav className="mx-auto max-w-[1440px] px-[clamp(16px,4vw,72px)]">
        <div className="flex justify-between items-center h-[64px] md:h-[78px]">
          {/* Brand */}
          <div className="flex-shrink min-w-0">
            <Logo />
          </div>

          {/* Desktop navigation + actions */}
          <div className="hidden lg:flex h-full items-center">
            <div className="flex h-full items-center gap-7 xl:gap-8 ml-10 2xl:ml-16 mr-7 xl:mr-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative inline-flex h-full items-center leading-none text-[0.875rem] transition-colors font-medium whitespace-nowrap ${
                    isActive(link.to)
                      ? 'text-therapy-sage-700 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-therapy-sage-600'
                      : 'text-therapy-warm-800 hover:text-therapy-sage-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              to="/kontaktai"
              className="inline-flex items-center justify-center bg-therapy-warm-900 text-white px-4 py-2 hover:bg-therapy-warm-800 transition-all duration-300 font-medium rounded-sm text-[0.875rem] h-[40px] whitespace-nowrap"
            >
              {language === 'lt' ? 'Registruotis' : 'Book a session'}
            </Link>
            <div className="ml-6 flex items-center gap-1.5 text-xs text-therapy-warm-400">
              <button
                onClick={() => changeLanguage('lt')}
                className={`transition-colors font-medium ${language === 'lt' ? 'text-therapy-warm-800 border-b border-therapy-warm-800 pb-0.5' : 'hover:text-therapy-warm-700'}`}
              >
                LT
              </button>
              <span className="text-therapy-warm-300">·</span>
              <button
                onClick={() => changeLanguage('en')}
                className={`transition-colors font-medium ${language === 'en' ? 'text-therapy-warm-800 border-b border-therapy-warm-800 pb-0.5' : 'hover:text-therapy-warm-700'}`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile actions: booking CTA + menu button. ml-4 guarantees at
              least 16 px between the logo and the button on narrow screens. */}
          <div className="lg:hidden flex items-center gap-1.5 sm:gap-2 ml-4 flex-shrink-0">
            <Link
              to="/kontaktai"
              className="inline-flex items-center justify-center bg-therapy-warm-900 text-white px-2.5 py-2 sm:px-3.5 hover:bg-therapy-warm-800 transition-all duration-300 font-medium rounded-sm text-[0.75rem] sm:text-[0.8rem] whitespace-nowrap"
            >
              {t.contact.ctaContact}
            </Link>
            <button
              className="p-2 text-therapy-warm-700 hover:text-therapy-sage-700 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <>
            <motion.div
              className="lg:hidden fixed inset-0 bg-black/30 z-30 top-[64px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              className="lg:hidden fixed left-0 right-0 top-[64px] bg-therapy-warm-50 shadow-xl z-40"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="px-6 py-6">
                <div className="flex flex-col gap-1">
                  <Link
                    to="/"
                    className={`text-base font-medium transition-colors py-3 border-b border-therapy-warm-200 ${
                      isActive('/')
                        ? 'text-therapy-sage-700'
                        : 'text-therapy-warm-800 hover:text-therapy-sage-600'
                    }`}
                  >
                    {language === 'lt' ? 'Pagrindinis' : 'Home'}
                  </Link>
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`text-base font-medium transition-colors py-3 border-b border-therapy-warm-200 ${
                        isActive(link.to)
                          ? 'text-therapy-sage-700'
                          : 'text-therapy-warm-800 hover:text-therapy-sage-600'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="pt-4 flex items-center gap-3">
                    <Link
                      to="/kontaktai"
                      className="flex-1 inline-flex items-center justify-center bg-therapy-warm-900 text-white px-5 py-2.5 rounded-sm text-sm font-medium"
                    >
                      {t.contact.cta}
                    </Link>
                    <div className="flex items-center gap-1.5 text-sm text-therapy-warm-400">
                      <button
                        onClick={() => {
                          changeLanguage('lt');
                          setIsMenuOpen(false);
                        }}
                        className={`font-medium transition-colors ${language === 'lt' ? 'text-therapy-warm-800' : 'hover:text-therapy-warm-700'}`}
                      >
                        LT
                      </button>
                      <span className="text-therapy-warm-300">·</span>
                      <button
                        onClick={() => {
                          changeLanguage('en');
                          setIsMenuOpen(false);
                        }}
                        className={`font-medium transition-colors ${language === 'en' ? 'text-therapy-warm-800' : 'hover:text-therapy-warm-700'}`}
                      >
                        EN
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </nav>
    </motion.header>
  );
}
