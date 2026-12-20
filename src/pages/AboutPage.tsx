import React from 'react';
import { FadeIn } from '../components/ui/animations';
import { CTASection } from '../components/shared/CTASection';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  const { language } = useLanguage();
  const t = useTranslations(language);
  useDocumentMeta('about', language);

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-10 md:pb-14">
        <FadeIn>
          <span className="text-xs tracking-[0.15em] uppercase text-therapy-sage-600 font-medium mb-4 block">
            {language === 'lt' ? 'Apie mane' : 'About me'}
          </span>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-normal leading-tight mb-10 md:mb-12">
            {t.about.title}
          </h1>
        </FadeIn>

        <section className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] gap-10 md:gap-12 lg:gap-16 items-start">
          <FadeIn delay={0.1}>
            <div className="max-w-3xl space-y-5 text-base md:text-[1.0625rem] leading-[1.75] text-therapy-warm-700">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="w-full md:max-w-[420px] md:justify-self-end">
              <img
                src="/images/ramutis-about-portrait-960.webp"
                srcSet="/images/ramutis-about-portrait-640.webp 640w, /images/ramutis-about-portrait-960.webp 960w, /images/ramutis-about-portrait-1200.webp 1200w"
                sizes="(min-width: 768px) 420px, calc(100vw - 3rem)"
                width="1200"
                height="800"
                alt={language === 'lt' ? 'Ramutis Klimanskis žiūri į šoną, nespalvotas portretas' : 'Black-and-white portrait of Ramutis Klimanskis looking to the side'}
                className="block w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </div>
          </FadeIn>
        </section>

        <FadeIn delay={0.2}>
          <section className="mt-16 md:mt-20 max-w-3xl">
            <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 mb-6 font-normal">
              {t.about.approachTitle}
            </h2>
            <div className="space-y-4 text-base md:text-[1.0625rem] text-therapy-warm-700 leading-[1.75]">
              {t.about.approach.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.3}>
          <section className="mt-16 md:mt-20 max-w-3xl">
            <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 mb-6 md:mb-8 font-normal">
              {t.about.education.title}
            </h2>
            <div className="space-y-6">
              {t.about.education.items.map((item, index) => (
                <React.Fragment key={index}>
                  {index === 0 && (
                    <h3 className="pt-1 text-sm uppercase tracking-[0.14em] text-therapy-sage-700 font-medium">
                      {language === 'lt' ? 'Akademinis išsilavinimas' : 'Academic education'}
                    </h3>
                  )}
                  {index === 2 && (
                    <h3 className="pt-4 text-sm uppercase tracking-[0.14em] text-therapy-sage-700 font-medium">
                      {language === 'lt' ? 'Profesiniai mokymai ir supervizijos' : 'Professional training and supervision'}
                    </h3>
                  )}
                  <div>
                    <div className="text-sm md:text-base font-medium text-therapy-warm-900 mb-1.5">
                      {item.title}
                    </div>
                    <div className="text-sm md:text-[0.9375rem] text-therapy-sage-700 mb-1">
                      {item.institution}
                    </div>
                    {item.details && (
                      <div className="text-sm text-therapy-warm-600 leading-relaxed">
                        {item.details}
                      </div>
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div className="mt-8 pt-5 border-t border-therapy-warm-100">
              <p className="text-therapy-warm-600 text-sm leading-relaxed">
                {t.about.education.note}
              </p>
            </div>
          </section>
        </FadeIn>
      </div>

      <CTASection
        title={language === 'lt' ? 'Norite susisiekti?' : 'Want to get in touch?'}
        buttonText={t.contact.cta}
      />
    </div>
  );
}
