import type { Article, LocalizedText } from '../content';
import type { Language } from '../hooks/useLanguage';

export function getReadingMinutes(article: Article, language: Language): number {
  const wordCount = article.content
    .map((block) => ('text' in block ? block.text[language] : (block as LocalizedText)[language]))
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(wordCount / 200));
}

export function articlePath(article: Article, language: Language): string {
  if (language === 'en') {
    const slug = article.slugEn ?? article.slug;
    return `/en/writings/${slug}`;
  }
  return `/tekstai/${article.slug}`;
}

export function formatPublishedDate(article: Article, language: Language): string {
  return new Intl.DateTimeFormat(language === 'lt' ? 'lt-LT' : 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(article.publishedAt));
}
