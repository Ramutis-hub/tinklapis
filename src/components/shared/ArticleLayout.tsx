import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Article } from '../../content';
import { CATEGORY_LABELS } from '../../content';
import type { Language } from '../../hooks/useLanguage';
import { getReadingMinutes } from '../../utils/articleMeta';
import { AuthorBio } from './AuthorBio';
import { RelatedArticles } from './RelatedArticles';

interface ArticleLayoutProps {
  article: Article;
  language: Language;
}

export function ArticleLayout({ article, language }: ArticleLayoutProps) {
  const lang = language;
  const therapyPath = article.category === 'Porų terapija'
    ? '/poru-terapija'
    : article.category === 'Artumas ir seksualumas'
      ? '/artumas-ir-seksualumas'
      : '/individuali-terapija';
  const therapyLabel = article.category === 'Porų terapija'
    ? (lang === 'en' ? 'Couples therapy' : 'Porų terapija')
    : article.category === 'Artumas ir seksualumas'
      ? (lang === 'en' ? 'Intimacy and sexuality' : 'Artumas ir seksualumas')
      : (lang === 'en' ? 'Individual therapy' : 'Individuali terapija');

  interface PageLink { to: string; label: string }
  const pageLinks: PageLink[] = (() => {
    const individualLink: PageLink = {
      to: '/individuali-terapija',
      label: lang === 'en' ? 'Individual psychotherapy' : 'Individuali psichoterapija',
    };
    const couplesLink: PageLink = {
      to: '/poru-terapija',
      label: lang === 'en' ? 'Couples therapy' : 'Porų terapija',
    };
    const intimacyLink: PageLink = {
      to: '/artumas-ir-seksualumas',
      label: lang === 'en' ? 'Intimacy and sexuality' : 'Artumas ir seksualumas',
    };
    if (article.slug === 'kai-artumas-tampa-atrama' || article.slug === 'meile-ir-savipakankamumo-iliuzija') {
      return [individualLink, couplesLink];
    }
    if (article.slug === 'ar-mums-patogu-kalbeti-apie-seksualuma' || article.slug === 'some-reflections-on-sexuality-in-couples') {
      return [intimacyLink, couplesLink];
    }
    return [{ to: therapyPath, label: therapyLabel }];
  })();

  return (
    <article className="bg-white">
      <div className="max-w-[44rem] mx-auto px-6 pt-8 md:pt-12 pb-10 md:pb-16">
        <Link
          to={lang === 'en' ? '/en/writings' : '/tekstai'}
          className="inline-flex items-center gap-2 text-sm text-therapy-warm-500 hover:text-therapy-sage-600 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          {lang === 'en' ? 'View all writing' : 'Visi tekstai'}
        </Link>

        <div className="mb-3">
          <span className="text-[0.8125rem] font-medium text-therapy-sage-700 tracking-wide">
            {CATEGORY_LABELS[article.category][lang]}
          </span>
        </div>

        <h1 className="font-serif text-2xl md:text-3xl lg:text-4xl text-therapy-warm-800 font-normal leading-tight mb-5">
          {article.title[lang]}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-therapy-warm-500 mb-8 md:mb-10">
          <span>{lang === 'en' ? `${getReadingMinutes(article, lang)} min read` : `${getReadingMinutes(article, lang)} min. skaitymo`}</span>
        </div>

        {article.subtitle && (
          <p className="text-base md:text-lg text-therapy-warm-600 font-normal italic mb-8 leading-relaxed">
            {article.subtitle[lang]}
          </p>
        )}

        {article.epigraph && (
          <blockquote className="border-l-2 border-therapy-warm-300 pl-5 my-10 not-italic">
            <p className="text-base md:text-lg text-therapy-warm-600 italic leading-relaxed">
              „{article.epigraph.quote[lang]}“
            </p>
            {article.epigraph.source && (
              <footer className="mt-2 text-sm text-therapy-warm-500">
                – {article.epigraph.source[lang]}
              </footer>
            )}
          </blockquote>
        )}

        <div className="space-y-5 md:space-y-6">
          {article.content.map((block, i) => {
            if ('type' in block && block.type === 'h2') {
              return (
                <h2
                  key={i}
                  className="pt-4 text-xl md:text-2xl font-serif text-therapy-warm-800 font-normal leading-snug"
                >
                  {block.text[lang]}
                </h2>
              );
            }
            const text: string = 'type' in block || 'href' in block ? block.text[lang] : block[lang];
            if ('href' in block) {
              const anchor = lang === 'en' ? '“Note sur l’enfant”' : '„Note sur l’enfant“';
              const [before, after] = text.split(anchor);
              return (
                <p key={i} className="text-lg text-therapy-warm-700 leading-[1.75]">
                  {before}
                  <a
                    href={block.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 decoration-therapy-warm-300 hover:text-therapy-sage-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-therapy-sage-600 rounded-sm"
                  >
                    {anchor}
                  </a>
                  {after}
                </p>
              );
            }
            const isDialogue = text.trimStart().startsWith('–');
            return (
              <p
                key={i}
                className={`text-lg text-therapy-warm-700 leading-[1.75]${isDialogue ? ' font-medium text-therapy-warm-800' : ''}`}
              >
                {text}
              </p>
            );
          })}
        </div>

        <div className="mt-10 pt-6 border-t border-therapy-warm-200">
          {pageLinks.map((link, i) => (
            <div key={link.to} className={i === 0 ? undefined : 'mt-2'}>
              <Link to={link.to} className="inline-flex items-center text-sm font-medium text-therapy-sage-700 hover:text-therapy-sage-800 transition-colors">
                {i === 0
                  ? (lang === 'en' ? `Explore ${link.label}` : `Sužinoti daugiau apie: ${link.label}`)
                  : link.label}
                <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[44rem] mx-auto px-6">
        <AuthorBio isEnglish={lang === 'en'} />
      </div>

      <RelatedArticles article={article} language={lang} />
    </article>
  );
}
