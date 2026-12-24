import React, { useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FadeIn } from '../components/ui/animations';
import { ArticleCard } from '../components/shared/ArticleCard';
import { articles, CATEGORY_LABELS } from '../content';
import type { ArticleCategory } from '../content';
import { useLanguage } from '../hooks/useLanguage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type FilterKey = 'visi' | ArticleCategory;

const FILTER_ORDER: FilterKey[] = [
  'visi',
  'Santykiai',
  'Porų terapija',
  'Psichoterapija',
  'Artumas ir seksualumas',
  'Gedėjimas',
];

const QUERY_PARAM = 'kategorija';

const SLUG_BY_CATEGORY: Record<ArticleCategory, string> = {
  'Santykiai': 'santykiai',
  'Porų terapija': 'poru-terapija',
  'Psichoterapija': 'psichoterapija',
  'Artumas ir seksualumas': 'artumas-ir-seksualumas',
  'Gedėjimas': 'gedejimas',
};

const CATEGORY_BY_SLUG: Record<string, ArticleCategory> = Object.entries(SLUG_BY_CATEGORY).reduce(
  (acc, [cat, slug]) => { acc[slug] = cat as ArticleCategory; return acc; },
  {} as Record<string, ArticleCategory>
);

export function ArticlesListPage() {
  const { language, changeLanguage } = useLanguage();
  const forced = window.location.pathname.startsWith('/en/') ? 'en' : window.location.pathname.startsWith('/tekstai') ? 'lt' : undefined;
  const activeLanguage = forced ?? language;

  useEffect(() => {
    if (forced && language !== forced) {
      changeLanguage(forced);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forced]);

  useDocumentMeta('writing', activeLanguage);
  const [searchParams, setSearchParams] = useSearchParams();

  const activeFilter: FilterKey = useMemo(() => {
    const param = searchParams.get(QUERY_PARAM);
    if (param && param in CATEGORY_BY_SLUG) {
      return CATEGORY_BY_SLUG[param];
    }
    return 'visi';
  }, [searchParams]);

  const sortedArticles = useMemo(() => {
    return [...articles].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
  }, []);

  const filteredArticles = useMemo(() => {
    if (activeFilter === 'visi') return sortedArticles;
    return sortedArticles.filter((a) => a.category === activeFilter);
  }, [sortedArticles, activeFilter]);

  const handleFilterClick = (filter: FilterKey) => {
    if (filter === 'visi') {
      setSearchParams({});
    } else {
      const slug = SLUG_BY_CATEGORY[filter];
      setSearchParams({ [QUERY_PARAM]: slug });
    }
  };

  const filterLabel = (key: FilterKey): string => {
    if (key === 'visi') return activeLanguage === 'lt' ? 'Visi' : 'All';
    return CATEGORY_LABELS[key][activeLanguage];
  };

  return (
    <div className="bg-white">
      <div className="max-w-[1000px] mx-auto px-5 md:px-6 pt-12 md:pt-16 pb-6 md:pb-8">
        <FadeIn>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-medium leading-tight mb-3">
            {activeLanguage === 'lt' ? 'Tekstai' : 'Writing'}
          </h1>
          <p className="text-base md:text-lg text-therapy-warm-600 leading-relaxed max-w-2xl">
            {activeLanguage === 'lt'
              ? 'Mintys apie santykius, psichoterapiją, artumą ir žmogaus patirtį.'
              : 'Reflections on relationships, psychotherapy, intimacy and human experience.'}
          </p>
        </FadeIn>
      </div>

      <section className="py-4 md:py-6 border-y border-therapy-warm-200/60">
        <div className="max-w-[1000px] mx-auto px-5 md:px-6">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {FILTER_ORDER.map((key) => {
              const isActiveFilter = activeFilter === key;
              return (
                <button
                  key={key}
                  onClick={() => handleFilterClick(key)}
                  className={`text-[0.9375rem] transition-colors ${
                    isActiveFilter
                      ? 'text-therapy-warm-800 font-medium'
                      : 'text-therapy-warm-600 hover:text-therapy-warm-800'
                  }`}
                >
                  <span className={isActiveFilter ? 'border-b border-therapy-warm-800 pb-0.5' : ''}>
                    {filterLabel(key)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-white">
        <div className="max-w-[1000px] mx-auto px-5 md:px-6">
          {filteredArticles.length === 0 ? (
            <p className="text-sm text-therapy-warm-400 italic">
              {activeLanguage === 'lt' ? 'Šioje kategorijoje tekstų kol kas nėra.' : 'No texts in this category yet.'}
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {filteredArticles.map((article, i) => (
                <FadeIn key={article.slug} delay={(i % 2) * 0.1}>
                  <ArticleCard article={article} language={activeLanguage} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
