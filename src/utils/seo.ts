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

export function canonicalUrlForArticle(article: Article, language: Language): string {
  return language === 'en'
    ? `${SITE_URL}/en/writings/${article.slugEn ?? article.slug}/`
    : `${SITE_URL}/tekstai/${article.slug}/`;
}

export function canonicalUrlForWritingList(language: Language): string {
  return language === 'en' ? `${SITE_URL}/en/writings/` : `${SITE_URL}/tekstai/`;
}

function setAlternateLink(href: string, hreflang: string) {
  let link = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    document.head.appendChild(link);
  }
  link.href = href;
}

export function removeAlternateLinks() {
  document.head
    .querySelectorAll('link[rel="alternate"][data-bilingual]')
    .forEach((el) => el.remove());
}

// Bidirectional hreflang for a language pair of pages (lt ↔ en).
export function setWritingAlternateLinks(article?: Article, slugEn?: string) {
  removeAlternateLinks();
  const ltPath = article ? `/tekstai/${article.slug}/` : '/tekstai/';
  const enPath = article
    ? `/en/writings/${slugEn ?? article.slug}/`
    : '/en/writings/';
  const pairs: Array<[string, string]> = [
    ['lt', canonicalUrlForPath(ltPath.replace(/\/$/, ''))],
    ['en', canonicalUrlForPath(enPath.replace(/\/$/, ''))],
    ['x-default', canonicalUrlForPath(ltPath.replace(/\/$/, ''))],
  ];
  pairs.forEach(([hreflang, href]) => {
    setAlternateLink(href, hreflang);
    const added = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
    added?.setAttribute('data-bilingual', 'true');
  });
}

export function setArticleStructuredData(article: Article, language: Language) {
  removeArticleStructuredData();

  const url = canonicalUrlForArticle(article, language);
  const listUrl = canonicalUrlForWritingList(language);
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
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        image: `${SITE_URL}/images/og-share.jpg`,
        author: { '@id': personId },
        publisher: { '@id': personId },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
        '@type': 'ListItem', position: 1, name: language === 'en' ? 'Home' : 'Pagrindinis', item: `${SITE_URL}/`,
      },
          { '@type': 'ListItem', position: 2, name: language === 'en' ? 'Writing' : 'Tekstai', item: listUrl },
          { '@type': 'ListItem', position: 3, name: article.title[language], item: url },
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
