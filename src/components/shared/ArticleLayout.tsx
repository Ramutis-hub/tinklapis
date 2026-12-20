import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Article } from '../../content';
import { CATEGORY_LABELS } from '../../content';
import type { Language } from '../../hooks/useLanguage';
import { getReadingMinutes, formatPublishedDate } from '../../utils/articleMeta';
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

  return (
    <article className="bg-white">
      <div className="max-w-[44rem] mx-auto px-6 pt-8 md:pt-12 pb-10 md:pb-16">
        <Link
          to="/tekstai"
          className="inline-flex items-center gap-2 text-sm text-therapy-warm-500 hover:text-therapy-sage-600 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          {lang === 'en' ? 'View all writing' : 'Visi tekstai'}
        </Link>

        <div className="mb-3">
          <span className="text-xs font-medium text-therapy-sage-600 tracking-wide">
            {CATEGORY_LABELS[article.category][lang]}
          </span>
        </div>

        <h1 className="font-serif text-2xl md:text-3xl lg:text-4xl text-therapy-warm-800 font-normal leading-tight mb-5">
          {article.title[lang]}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-therapy-warm-500 mb-8 md:mb-10">
          <time dateTime={article.publishedAt}>{formatPublishedDate(article, lang)}</time>
          <span aria-hidden="true">·</span>
          <span>{lang === 'en' ? `${getReadingMinutes(article, lang)} min read` : `${getReadingMinutes(article, lang)} min. skaitymo`}</span>
        </div>

        {article.subtitle && (
          <p className="text-base md:text-lg text-therapy-warm-500 font-normal italic mb-8 leading-relaxed">
            {article.subtitle[lang]}
          </p>
        )}

        <div className="space-y-5 md:space-y-6">
          {article.content.map((paragraph, i) => (
            <p
              key={i}
              className="text-base md:text-[1.0625rem] text-therapy-warm-700 leading-[1.85]"
            >
              {paragraph[lang]}
            </p>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-therapy-warm-200">
          <Link to={therapyPath} className="inline-flex items-center text-sm font-medium text-therapy-sage-700 hover:text-therapy-sage-800 transition-colors">
            {lang === 'en' ? `Explore ${therapyLabel}` : `Sužinoti daugiau apie: ${therapyLabel}`} <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>
      </div>

      <div className="max-w-[44rem] mx-auto px-6">
        <AuthorBio isEnglish={lang === 'en'} />
      </div>

      <RelatedArticles article={article} language={lang} />
    </article>
  );
}
