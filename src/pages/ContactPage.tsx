import React from 'react';
import { Phone, Mail, Clock, MapPin, Languages, HeartHandshake } from 'lucide-react';
import { FadeIn } from '../components/ui/animations';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ContactForm } from '../components/shared/ContactForm';

export function ContactPage() {
  const { language } = useLanguage();
  const t = useTranslations(language);
  useDocumentMeta('contact', language);

  const infoItems = [
    {
      icon: Phone,
      label: t.contact.phone,
      content: (
        <a href="tel:+37062176092" className="text-therapy-warm-800 font-medium hover:text-therapy-sage-700 transition-colors text-[15px] md:text-base">
          +370 621 76092
        </a>
      ),
    },
    {
      icon: Mail,
      label: t.contact.email,
      content: (
        <a
          href="mailto:ramutis.klimanskis@gmail.com"
          className="text-therapy-warm-800 font-medium hover:text-therapy-sage-700 transition-colors text-[15px] md:text-base break-all"
        >
          ramutis.klimanskis@gmail.com
        </a>
      ),
    },
    {
      icon: MapPin,
      label: t.contact.address,
      content: (
        <a
          href="https://www.google.com/maps/search/?api=1&query=Liepyno+g.+11%2C+Vilnius"
          target="_blank"
          rel="noopener noreferrer"
          className="text-therapy-warm-800 font-medium hover:text-therapy-sage-700 transition-colors text-[15px] md:text-base"
        >
          {language === 'lt' ? 'Vilnius, Žvėrynas, Liepyno g. 11.' : 'Liepyno St. 11, Žvėrynas, Vilnius'}
        </a>
      ),
    },
    {
      icon: Clock,
      label: t.contact.hours,
      content: (
        <p className="text-therapy-warm-800 font-medium text-[15px] md:text-base">{t.contact.workingHours}</p>
      ),
    },
    {
      icon: Languages,
      label: language === 'lt' ? 'Konsultacijų būdai ir kalbos' : 'Session formats and languages',
      content: (
        <p className="text-therapy-warm-700 text-[15px] md:text-base leading-relaxed">
          {t.contact.description}. {t.contact.languages}
        </p>
      ),
    },
    {
      icon: HeartHandshake,
      label: null,
      content: (
        <p className="text-therapy-warm-700 text-[15px] md:text-base font-medium">{t.contact.lgbtFriendly}</p>
      ),
    },
  ];

  return (
    <div className="bg-therapy-warm-50 min-h-screen">
      <div className="max-w-[1104px] mx-auto px-5 md:px-6 pt-14 md:pt-20 pb-14 md:pb-20">
        <FadeIn>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-normal leading-tight mb-5">
            {t.contact.title}
          </h1>
          <p className="text-therapy-warm-700 text-base md:text-lg leading-relaxed max-w-2xl mb-10 md:mb-14">
            {t.contact.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-[40fr_60fr] gap-12 lg:gap-16 xl:gap-[72px]">
          {/* Left column: contact info */}
          <FadeIn delay={0.1}>
            <div className="space-y-6">
              {infoItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-3.5">
                    <Icon className="text-therapy-sage-600 flex-shrink-0 mt-0.5" size={18} aria-hidden="true" />
                    <div>
                      {item.label && (
                        <p className="text-therapy-warm-600 text-xs font-medium uppercase tracking-wide mb-1">
                          {item.label}
                        </p>
                      )}
                      {item.content}
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>

          {/* Right column: form */}
          <FadeIn delay={0.2}>
            <div className="bg-white border border-therapy-warm-200 p-6 md:p-8">
              <h2 className="text-lg md:text-xl font-serif text-therapy-warm-800 font-normal mb-6">
                {language === 'lt' ? 'Susisiekite su manimi' : 'Get in touch with me'}
              </h2>
              <ContactForm />
            </div>
          </FadeIn>
        </div>

        {/* Cancellation policy */}
        <FadeIn delay={0.3}>
          <div className="mt-12 md:mt-16 max-w-[760px] border-t border-therapy-warm-200 pt-8">
            <p className="text-therapy-warm-800 text-sm font-medium mb-2">{t.contact.cancellationTitle}</p>
            <div className="space-y-2 text-left">
              {t.contact.cancellationPolicy.split('\n\n').map((para, i) => (
                <p key={i} className="text-therapy-warm-700 text-xs md:text-sm leading-relaxed">{para}</p>
              ))}
            </div>
            <p className="text-therapy-warm-700 text-xs md:text-sm mt-2">{t.contact.paymentSubsequent}</p>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
