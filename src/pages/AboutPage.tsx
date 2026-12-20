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
  const firstParagraph = t.about.paragraphs[0];
  const secondParagraph = t.about.paragraphs[1];
  const remainingParagraphs = t.about.paragraphs.slice(2);

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-10 md:pb-14">
        <FadeIn>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-normal leading-tight mb-10 md:mb-12">
            {t.about.title}
          </h1>
        </FadeIn>

        <section className="max-w-[1160px] mx-auto grid lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] gap-y-5 lg:gap-x-14 items-center">
          <FadeIn delay={0.1}>
            <div className="space-y-5 text-base md:text-[1.0625rem] leading-[1.7] text-therapy-warm-700">
              <div>
                <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 font-normal leading-tight">
                  Ramutis Klimanskis
                </h2>
                <p className="mt-1 text-base md:text-[1.0625rem] text-therapy-sage-700 leading-[1.65]">
                  {language === 'lt' ? 'Klinikinis psichologas, psichoterapeutas' : 'Clinical Psychologist, Psychotherapist'}
                </p>
              </div>
              <p>{firstParagraph}</p>
            </div>
          </FadeIn>
          <div className="lg:row-span-2 lg:self-center">
            <FadeIn delay={0.15}>
              <img
                src="/images/ramutis-about-graphite-960.webp"
                srcSet="/images/ramutis-about-graphite-640.webp 640w, /images/ramutis-about-graphite-960.webp 960w, /images/ramutis-about-graphite-1280.webp 1280w, /images/ramutis-about-graphite-1536.webp 1536w"
                sizes="(min-width: 1200px) 530px, (min-width: 1024px) 43vw, calc(100vw - 3rem)"
                width="1536"
                height="1024"
                alt={language === 'lt' ? 'Ramutis Klimanskis, psichoterapeutas Vilniuje' : 'Ramutis Klimanskis, psychotherapist in Vilnius'}
                className="block w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <p className="lg:col-start-1 lg:row-start-2 text-base md:text-[1.0625rem] leading-[1.7] text-therapy-warm-700">
              {secondParagraph}
            </p>
          </FadeIn>
        </section>

        <FadeIn delay={0.25}>
          <div className="max-w-[896px] mx-auto mt-7 lg:mt-9 space-y-5 text-base md:text-[1.0625rem] leading-[1.7] text-therapy-warm-700">
            {remainingParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <section className="mt-12 md:mt-14 max-w-[896px] mx-auto">
            <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 mb-6 font-normal">
              {t.about.approachTitle}
            </h2>
            <div className="space-y-5 text-base md:text-[1.0625rem] text-therapy-warm-700 leading-[1.7]">
              {t.about.approach.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.35}>
          <section className="mt-12 md:mt-14 max-w-[896px] mx-auto">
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
        title={language === 'lt' ? 'Jeigu svarstote apie galimybę susitikti, galite man parašyti.' : 'If you are considering meeting, you are welcome to write to me.'}
        buttonText={language === 'lt' ? 'Susisiekti' : 'Get in touch'}
      />
    </div>
  );
}
