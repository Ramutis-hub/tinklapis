import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LanguageProvider } from './hooks/useLanguage';
import { trackVisit, trackContactPageView, initLinkClickTracking } from './utils/analytics';
import { Header } from './components/layout/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { CouplesTherapyPage } from './pages/CouplesTherapyPage';
import { IndividualTherapyPage } from './pages/IndividualTherapyPage';
import { IntimacySexualityPage } from './pages/IntimacySexualityPage';
import { ArticlesListPage } from './pages/ArticlesListPage';
import { ArticlePage } from './pages/ArticlePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { StatsDashboardPage } from './pages/StatsDashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';

function VisitTracker() {
  const location = useLocation();
  useEffect(() => {
    trackVisit();
    if (location.pathname === '/kontaktai' || location.pathname.startsWith('/kontaktai/')) {
      trackContactPageView();
    }
  }, [location.pathname]);
  return null;
}

export function App() {
  return (
    <LanguageProvider>
    <BrowserRouter>
      <VisitTracker />
      <ScrollToTop />
      <LinkClickTracker />
      <div className="min-h-screen bg-therapy-sand-50 flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/poru-terapija" element={<CouplesTherapyPage />} />
            <Route path="/individuali-terapija" element={<IndividualTherapyPage />} />
            <Route path="/artumas-ir-seksualumas" element={<IntimacySexualityPage />} />
            <Route path="/tekstai" element={<ArticlesListPage />} />
            <Route path="/tekstai/:slug" element={<ArticlePage />} />
            <Route path="/en/writings" element={<ArticlesListPage />} />
            <Route path="/en/writings/:slug" element={<ArticlePage />} />
            <Route path="/apie-mane" element={<AboutPage />} />
            <Route path="/kontaktai" element={<ContactPage />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
            <Route path="/statistika" element={<StatsDashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;

// Global tel:/mailto: click listener; mounts once.
function LinkClickTracker() {
  useEffect(() => {
    initLinkClickTracking();
  }, []);
  return null;
}
