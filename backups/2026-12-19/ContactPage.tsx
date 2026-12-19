import React from 'react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { FadeIn } from '../components/ui/animations';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ContactForm } from '../components/shared/ContactForm';

export function ContactPage() {
  const { language } = useLanguage();
  const t = useTranslations(language);
  useDocumentMeta('contact', language);

  return (
    <div className="bg-therapy-warm-800 relative overflow-hidden min-h-screen">
      <div className="absolute top-0 left-0 w-72 h-72 bg-therapy-sage-300/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-therapy-sage-300/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 pt-16 md:pt-24 pb-16 md:pb-24 relative z-10">
        <FadeIn>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white font-normal leading-tight mb-5">
            {t.contact.title}
          </h1>
          <p className="text-therapy-warm-100 text-base md:text-lg leading-relaxed mb-10">
            {t.contact.subtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            <div className="flex items-start gap-3 group">
              <Phone className="text-therapy-sage-400 flex-shrink-0 mt-0.5 group-hover:text-therapy-sage-300 transition-colors" size={18} />
              <div>
                <p className="text-therapy-warm-400 text-xs font-medium mb-0.5">{t.contact.phone}</p>
                <a href="tel:+37062176092" className="text-white font-medium hover:text-therapy-sage-300 transition-colors text-sm md:text-base">
                  +370 621 76092
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 group">
              <Mail className="text-therapy-sage-400 flex-shrink-0 mt-0.5 group-hover:text-therapy-sage-300 transition-colors" size={18} />
              <div>
                <p className="text-therapy-warm-400 text-xs font-medium mb-0.5">{t.contact.email}</p>
                <a href="mailto:ramutis.klimanskis@gmail.com" className="text-white font-medium hover:text-therapy-sage-300 transition-colors break-all text-sm">
                  ramutis.klimanskis@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 group">
              <MapPin className="text-therapy-sage-400 flex-shrink-0 mt-0.5 group-hover:text-therapy-sage-300 transition-colors" size={18} />
              <div>
                <p className="text-therapy-warm-400 text-xs font-medium mb-0.5">{t.contact.address}</p>
                <p className="text-white font-medium text-sm md:text-base">Liepyno g. 11, Vilnius</p>
              </div>
            </div>
            <div className="flex items-start gap-3 group">
              <Clock className="text-therapy-sage-400 flex-shrink-0 mt-0.5 group-hover:text-therapy-sage-300 transition-colors" size={18} />
              <div>
                <p className="text-therapy-warm-400 text-xs font-medium mb-0.5">{t.contact.hours}</p>
                <p className="text-white font-medium text-sm md:text-base">{t.contact.workingHours}</p>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.25}>
          <div className="p-6 md:p-8 bg-therapy-warm-700/40 border border-therapy-warm-600/40 rounded-sm mb-10">
            <h2 className="text-lg md:text-xl font-serif text-white font-normal mb-6">
              {language === 'lt' ? 'Susisiekite su manimi' : 'Get in touch with me'}
            </h2>
            <p className="text-therapy-warm-100 text-sm md:text-base leading-relaxed mb-6">
              {language === 'lt'
                ? 'Jeigu norėtumėte užsiregistruoti konsultacijai arba turite klausimų, galite parašyti man naudodamiesi šia forma.'
                : 'If you would like to book a consultation or have questions, you are welcome to write to me using this form.'}
            </p>
            <ContactForm />
          </div>
        </FadeIn>

        <FadeIn delay={0.35}>
          <div className="text-center mb-10 space-y-1.5">
            <p className="text-therapy-warm-200 text-sm">{t.contact.description}</p>
            <p className="text-therapy-warm-300 text-sm">{t.contact.languages}</p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <span className="w-1 h-1 bg-therapy-sage-400 rounded-full" />
              <p className="text-therapy-warm-300 text-xs font-medium">{t.contact.lgbtFriendly}</p>
              <span className="w-1 h-1 bg-therapy-sage-400 rounded-full" />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.45}>
          <div className="pt-8 border-t border-therapy-warm-600/30">
            <div className="space-y-2 text-center">
              <p className="text-therapy-warm-200 text-sm font-medium">{t.contact.cancellationTitle}</p>
              <div className="space-y-2">
                {t.contact.cancellationPolicy.split('\n\n').map((para, i) => (
                  <p key={i} className="text-therapy-warm-300 text-xs md:text-sm leading-relaxed">{para}</p>
                ))}
              </div>
              <p className="text-therapy-warm-300 text-xs md:text-sm">{t.contact.paymentNote}</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
