import { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getArticleBySlug } from '../content';
import { ArticleLayout } from '../components/shared/ArticleLayout';
import { useLanguage } from '../hooks/useLanguage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { setArticleStructuredData, removeArticleStructuredData } from '../utils/seo';

// /en/writings/* should always display in English, /tekstai/* in Lithuanian,
// regardless of the stored preference.
function pathLanguage(pathname: string): 'lt' | 'en' | undefined {
  if (pathname.startsWith('/en/')) return 'en';
  if (pathname.startsWith('/tekstai')) return 'lt';
  return undefined;
}

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, changeLanguage } = useLanguage();
  const forced = pathLanguage(window.location.pathname);
  const activeLanguage = forced ?? language;
  const article = slug ? getArticleBySlug(slug) : undefined;
  useDocumentMeta('article', activeLanguage, article ? article.title[activeLanguage] : undefined, article ? article.excerpt[activeLanguage] : undefined);

  useEffect(() => {
    if (forced && language !== forced) {
      changeLanguage(forced);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forced]);

  useEffect(() => {
    if (article) {
      setArticleStructuredData(article, activeLanguage);
    }
    return removeArticleStructuredData;
  }, [article, activeLanguage]);

  if (!article) {
    return <Navigate to={activeLanguage === 'en' ? '/en/writings' : '/tekstai'} replace />;
  }

  return <ArticleLayout article={article} language={activeLanguage} />;
}
