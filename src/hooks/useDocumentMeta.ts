import { useEffect } from 'react';
import type { Language } from './useLanguage';
import { articles } from '../content';
import { SITE_URL, CANONICAL_PATH_BY_PAGE, setWritingAlternateLinks, removeAlternateLinks } from '../utils/seo';

interface MetaContent {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

const META_BY_PAGE: Record<string, { lt: MetaContent; en: MetaContent }> = {
  home: {
    lt: {
      title: 'Psichoterapeutas Vilniuje | Ramutis Klimanskis',
      description: 'Psichoterapeutas Vilniuje ir online. Porų terapija, individuali psichoterapija, santykių sunkumai, seksualumo ir artumo temos.',
      ogTitle: 'Psichoterapeutas Vilniuje | Ramutis Klimanskis',
      ogDescription: 'Psichoterapeutas Vilniuje ir online. Porų terapija, individuali psichoterapija, santykių sunkumai, seksualumo ir artumo temos.',
    },
    en: {
      title: 'Psychotherapist in Vilnius | Ramutis Klimanskis',
      description: 'Psychotherapist in Vilnius and online. Couples therapy, individual psychotherapy, relationship difficulties, sexuality and intimacy.',
      ogTitle: 'Psychotherapist in Vilnius | Ramutis Klimanskis',
      ogDescription: 'Psychotherapist in Vilnius and online. Couples therapy, individual psychotherapy, relationship difficulties, sexuality and intimacy.',
    },
  },
  couples: {
    lt: {
      title: 'Porų terapija Vilniuje ir nuotoliu | Ramutis Klimanskis',
      description: 'Porų terapija gali padėti, kai santykyje daugėja konfliktų, tylos ar atsitraukimo. Konsultacijos gyvai Vilniuje ir internetu.',
      ogTitle: 'Porų terapija Vilniuje ir nuotoliu | Ramutis Klimanskis',
      ogDescription: 'Porų terapija gali padėti, kai santykyje daugėja konfliktų, tylos ar atsitraukimo.',
    },
    en: {
      title: 'Couples Therapy in Vilnius and Online | Ramutis Klimanskis',
      description: 'Couples therapy can help when conflict, silence, withdrawal or anger take up more space in the relationship. Sessions in person in Vilnius and online.',
      ogTitle: 'Couples Therapy | Ramutis Klimanskis',
      ogDescription: 'Couples therapy can help when conflict, silence, withdrawal or anger take up more space in the relationship.',
    },
  },
  individual: {
    lt: {
      title: 'Individuali psichoterapija Vilniuje | Ramutis Klimanskis',
      description: 'Individuali psichoterapija – erdvė tyrinėti savo vidinį gyvenimą, santykių modelius ir pasikartojančias situacijas.',
      ogTitle: 'Individuali psichoterapija Vilniuje | Ramutis Klimanskis',
      ogDescription: 'Individuali psichoterapija – erdvė tyrinėti savo vidinį gyvenimą, santykių modelius ir pasikartojančias situacijas.',
    },
    en: {
      title: 'Individual Psychotherapy in Vilnius | Ramutis Klimanskis',
      description: 'Individual psychotherapy offers a space to explore your inner life, relationship patterns, emotional difficulties and situations that keep repeating.',
      ogTitle: 'Individual Psychotherapy | Ramutis Klimanskis',
      ogDescription: 'Individual psychotherapy offers a space to explore your inner life, relationship patterns, emotional difficulties and situations that keep repeating.',
    },
  },
  sexuality: {
    lt: {
      title: 'Artumas ir seksualumas poroje | Ramutis Klimanskis',
      description: 'Seksualumas terapijoje – jautri sritis, susijusi su santykiu su savimi, kūnu, gėda, troškimu ir ribomis.',
      ogTitle: 'Artumas ir seksualumas poroje | Ramutis Klimanskis',
      ogDescription: 'Seksualumas terapijoje – jautri sritis, susijusi su santykiu su savimi, kūnu, gėda, troškimu ir ribomis.',
    },
    en: {
      title: 'Intimacy & Sexuality in Therapy | Ramutis Klimanskis',
      description: 'In therapy, sexuality is a sensitive area involving our relationship with ourselves, the body, shame, desire, boundaries and another person.',
      ogTitle: 'Intimacy & Sexuality | Ramutis Klimanskis',
      ogDescription: 'In therapy, sexuality is a sensitive area involving our relationship with ourselves, the body, shame, desire, boundaries and another person.',
    },
  },
  writing: {
    lt: {
      title: 'Tekstai apie psichoterapiją ir santykius | Ramutis Klimanskis',
      description: 'Mintys apie santykius, psichoterapiją, artumą ir žmogaus patirtį.',
      ogTitle: 'Tekstai apie psichoterapiją ir santykius | Ramutis Klimanskis',
      ogDescription: 'Mintys apie santykius, psichoterapiją, artumą ir žmogaus patirtį.',
    },
    en: {
      title: 'Writing on Relationships and Psychotherapy | Ramutis Klimanskis',
      description: 'Reflections on relationships, psychotherapy, intimacy and human experience.',
      ogTitle: 'Writing | Ramutis Klimanskis',
      ogDescription: 'Reflections on relationships, psychotherapy, intimacy and human experience.',
    },
  },
  about: {
    lt: {
      title: 'Ramutis Klimanskis | Klinikinis psichologas ir psichoterapeutas',
      description: 'Psichoterapeutas Ramutis Klimanskis. Dirbu individualiai ir su poromis Vilniuje bei nuotoliu.',
      ogTitle: 'Ramutis Klimanskis | Klinikinis psichologas ir psichoterapeutas',
      ogDescription: 'Psichoterapeutas Ramutis Klimanskis. Dirbu individualiai ir su poromis Vilniuje bei nuotoliu.',
    },
    en: {
      title: 'Ramutis Klimanskis | Clinical Psychologist and Psychotherapist',
      description: 'Psychotherapist Ramutis Klimanskis. I work with individuals and couples in Vilnius and online.',
      ogTitle: 'Ramutis Klimanskis | Clinical Psychologist and Psychotherapist',
      ogDescription: 'Psychotherapist Ramutis Klimanskis. I work with individuals and couples in Vilnius and online.',
    },
  },
  contact: {
    lt: {
      title: 'Kontaktai ir registracija | Ramutis Klimanskis',
      description: 'Susisiekite dėl psichoterapijos konsultacijos. Telefonas, el. paštas, adresas Liepyno g. 11, Vilnius.',
      ogTitle: 'Kontaktai ir registracija | Ramutis Klimanskis',
      ogDescription: 'Susisiekite dėl psichoterapijos konsultacijos.',
    },
    en: {
      title: 'Contact & Booking | Ramutis Klimanskis',
      description: 'Get in touch to arrange a consultation. Phone, email, address Liepyno g. 11, Vilnius.',
      ogTitle: 'Contact & Booking | Ramutis Klimanskis',
      ogDescription: 'Get in touch to arrange a consultation.',
    },
  },
  article: {
    lt: {
      title: 'Tekstai apie psichoterapiją ir santykius | Ramutis Klimanskis',
      description: 'Tekstas apie santykius ir terapiją.',
      ogTitle: 'Tekstai apie psichoterapiją ir santykius | Ramutis Klimanskis',
      ogDescription: 'Tekstas apie santykius ir terapiją.',
    },
    en: {
      title: 'Writing on Relationships and Psychotherapy | Ramutis Klimanskis',
      description: 'Writing on relationships and therapy.',
      ogTitle: 'Writing on Relationships and Psychotherapy | Ramutis Klimanskis',
      ogDescription: 'Writing on relationships and therapy.',
    },
  },
  notFound: {
    lt: {
      title: 'Puslapis nerastas | Ramutis Klimanskis',
      description: 'Puslapis nerastas.',
      ogTitle: 'Puslapis nerastas | Ramutis Klimanskis',
      ogDescription: 'Puslapis nerastas.',
    },
    en: {
      title: 'Page Not Found | Ramutis Klimanskis',
      description: 'Page not found.',
      ogTitle: 'Page Not Found | Ramutis Klimanskis',
      ogDescription: 'Page not found.',
    },
  },
  thankyou: {
    lt: {
      title: 'Ačiū už Jūsų žinutę | Ramutis Klimanskis',
      description: 'Žinutė sėkmingai išsiųsta.',
      ogTitle: 'Ačiū už Jūsų žinutę | Ramutis Klimanskis',
      ogDescription: 'Žinutė sėkmingai išsiųsta.',
    },
    en: {
      title: 'Thank you for your message | Ramutis Klimanskis',
      description: 'Your message was sent successfully.',
      ogTitle: 'Thank you for your message | Ramutis Klimanskis',
      ogDescription: 'Your message was sent successfully.',
    },
  },
};

export type MetaPageKey = keyof typeof META_BY_PAGE;

function setMetaTag(selector: string, attribute: string, content: string) {
  let element = document.head.querySelector(selector) as HTMLElement | null;
  if (!element) {
    element = document.createElement('meta');
    const [, attr, value] = selector.match(/\[(\w+)="([^"]+)"\]/) || [];
    if (attr && value) element.setAttribute(attr, value);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, content);
}

function setCanonical(path: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`;
}

function setOgUrl(path: string) {
  setMetaTag('meta[property="og:url"]', 'content', path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`);
}

function setOgType(type: 'website' | 'article') {
  setMetaTag('meta[property="og:type"]', 'content', type);
}

export function useDocumentMeta(pageKey: MetaPageKey, language: Language, customTitle?: string, customDescription?: string) {
  useEffect(() => {
    const meta = META_BY_PAGE[pageKey][language];
    const title = customTitle || meta.title;
    const description = customDescription || meta.description;

    document.title = title;
    document.documentElement.lang = language;

    setMetaTag('meta[name="description"]', 'content', description);
    setMetaTag('meta[property="og:title"]', 'content', customTitle || meta.ogTitle);
    setMetaTag('meta[property="og:description"]', 'content', customDescription || meta.ogDescription);
    setMetaTag('meta[property="og:locale"]', 'content', language === 'lt' ? 'lt_LT' : 'en_GB');
    setMetaTag('meta[name="twitter:title"]', 'content', customTitle || meta.ogTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', customDescription || meta.ogDescription);

    if (pageKey === 'home') {
      setCanonical('/');
      setOgUrl('/');
      setOgType('website');
    } else if (pageKey === 'article' || pageKey === 'writing') {
      const isArticle = pageKey === 'article';
      const path = window.location.pathname.replace(/\/$/, '');
      setCanonical(path);
      setOgUrl(path);
      setOgType(isArticle ? 'article' : 'website');
      if (isArticle) {
        setWritingAlternateLinksForCurrentArticle();
      } else {
        setWritingAlternateLinks(undefined);
      }
    } else if (CANONICAL_PATH_BY_PAGE[pageKey]) {
      const path = CANONICAL_PATH_BY_PAGE[pageKey];
      setCanonical(path);
      setOgUrl(path);
      setOgType('website');
    }
  }, [pageKey, language, customTitle, customDescription]);
  useEffect(() => {
    return () => {
      removeAlternateLinks();
    };
  }, []);
}

function setWritingAlternateLinksForCurrentArticle() {
  const slug = window.location.pathname.replace(/^\/(?:tekstai|en\/writings)\//, '').replace(/\/$/, '');
  const article = articles.find((a) => a.slug === slug || a.slugEn === slug);
  if (article) {
    setWritingAlternateLinks(article, article.slugEn);
  } else {
    setWritingAlternateLinks(undefined);
  }
}
