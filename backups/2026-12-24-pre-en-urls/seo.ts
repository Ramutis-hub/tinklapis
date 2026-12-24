import type { Language } from '../hooks/useLanguage';
import type { Article } from '../content';

export const SITE_URL = 'https://ramutisklimanskis.lt';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/ramutis_/',
  facebook: 'https://www.facebook.com/share/1ATd6BqpZH/',
} as const;

export const CANONICAL_PATH_BY_PAGE: Record<string, string> = {
  home: '/',
  couples: '/poru-terapija',
  individual: '/individuali-terapija',
  sexuality: '/artumas-ir-seksualumas',
  writing: '/tekstai',
  about: '/apie-mane',
  contact: '/kontaktai',
};

export function canonicalUrlForPath(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`;
}

export function canonicalUrlForArticle(slug: string): string {
  return `${SITE_URL}/tekstai/${slug}/`;
}

export function setArticleStructuredData(article: Article, language: Language) {
  removeArticleStructuredData();

  const url = canonicalUrlForArticle(article.slug);
  const personId = `${SITE_URL}/#person`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: article.title[language],
        description: article.excerpt[language],
        datePublished: article.publishedAt,
        inLanguage: language,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${url}/` },
        image: `${SITE_URL}/images/og-share.jpg`,
        author: { '@id': personId },
        publisher: { '@id': personId },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Pagrindinis', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Tekstai', item: `${SITE_URL}/tekstai/` },
          { '@type': 'ListItem', position: 3, name: article.title[language], item: `${url}/` },
        ],
      },
    ],
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = 'article-structured-data';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

export function removeArticleStructuredData() {
  document.getElementById('article-structured-data')?.remove();
}
