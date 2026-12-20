import React from 'react';
import { Link } from 'react-router-dom';
import type { Article } from '../../content';
import { CATEGORY_LABELS } from '../../content';
import { getReadingMinutes, formatPublishedDate } from '../../utils/articleMeta';
import type { Language } from '../../hooks/useLanguage';

interface ArticleCardProps {
  article: Article;
  language: Language;
  compact?: boolean;
}

export function ArticleCard({ article, language, compact = false }: ArticleCardProps) {
  return (
    <Link to={`/tekstai/${article.slug}`} className="group block h-full">
      <article className="flex flex-col h-full pb-5 border-b border-therapy-warm-200 transition-all duration-300 hover:border-therapy-sage-300">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-therapy-sage-600 tracking-wide mb-3">
          <span>{CATEGORY_LABELS[article.category][language]}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>{formatPublishedDate(article, language)}</time>
          <span aria-hidden="true">·</span>
          <span>
            {language === 'en' ? `${getReadingMinutes(article, language)} min read` : `${getReadingMinutes(article, language)} min. skaitymo`}
          </span>
        </div>
        <h3 className={`font-serif text-therapy-warm-800 font-medium leading-snug mb-3 group-hover:text-therapy-sage-700 transition-colors ${compact ? 'text-base md:text-lg' : 'text-lg md:text-xl'}`}>
          {article.title[language]}
        </h3>
        {!compact && (
          <p className="flex-1 text-sm text-therapy-warm-600 leading-relaxed mb-4">
            {article.excerpt[language]}
          </p>
        )}
        <span className="inline-flex items-center text-sm text-therapy-sage-600 font-medium group-hover:text-therapy-sage-700 transition-colors mt-auto">
          {language === 'en' ? 'Read' : 'Skaityti'}
          <span className="ml-1 transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </article>
    </Link>
  );
}
