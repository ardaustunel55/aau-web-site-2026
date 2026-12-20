import { useCallback, useEffect, useMemo, useState } from 'react';
import statsData from './data/statistics.json';
import { useLanguage } from './i18n/useLanguage';
import { initAnalytics, trackTabView } from './utils/analytics';

import SplashIntro from './components/SplashIntro';
import AnnouncementBanner from './components/AnnouncementBanner';
import Header from './components/Header';
import NotFound from './components/NotFound';
import CursorFollower from './components/CursorFollower';

import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import InstallAndRequirementsSection from './sections/InstallAndRequirementsSection';
import SocialFollowBanner from './components/SocialFollowBanner';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

const TAB_ORDER = ['home', 'features', 'about', 'contact'];
const VALID_TABS = new Set(TAB_ORDER);

function getInitialTab() {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#/, '').trim().toLowerCase();
  return VALID_TABS.has(hash) ? hash : 'home';
}

export default function App() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [edgeBump, setEdgeBump] = useState(null);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '').trim().toLowerCase();
      if (VALID_TABS.has(hash)) {
        setActiveTab(hash);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = useCallback((tabId) => {
    if (!VALID_TABS.has(tabId)) return;
    setActiveTab(tabId);
    if (window.location.hash !== `#${tabId}`) {
      window.history.pushState(null, '', `#${tabId}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    trackTabView(activeTab);
  }, [activeTab]);

  // Keyboard navigation between Liquid Glass tabs with Left/Right arrow keys (stops at edges with bump feedback)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
        return;
      }

      const currentIdx = TAB_ORDER.indexOf(activeTab);
      if (currentIdx === -1) return;

      e.preventDefault();
      if (e.key === 'ArrowRight') {
        if (currentIdx >= TAB_ORDER.length - 1) {
          setEdgeBump((prev) => ({ dir: 'right', seq: (prev?.seq ?? 0) + 1 }));
          return;
        }
        handleSelectTab(TAB_ORDER[currentIdx + 1]);
      } else {
        if (currentIdx <= 0) {
          setEdgeBump((prev) => ({ dir: 'left', seq: (prev?.seq ?? 0) + 1 }));
          return;
        }
        handleSelectTab(TAB_ORDER[currentIdx - 1]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, handleSelectTab]);

  const isUnknownRoute = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
    const path = window.location.pathname.replace(/\/+$/, '');
    return path !== base && path !== `${base}/index.html` && path !== '';
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isUnknownRoute) return;
    const expectedHash = `#${activeTab}`;
    if (!window.location.hash && activeTab === 'home') return;
    if (!VALID_TABS.has(window.location.hash.replace(/^#/, '').trim().toLowerCase())) {
      window.history.replaceState(null, '', expectedHash);
    }
  }, [activeTab, isUnknownRoute]);

  const totalApps = statsData.totalApps || 74;

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'features':
        return <FeaturesSection lang={lang} t={t} />;
      case 'about':
        return <AboutSection lang={lang} t={t} />;
      case 'contact':
        return <ContactSection t={t} />;
      case 'home':
      default:
        return (
          <>
            <HeroSection t={t} totalApps={totalApps} onNavigate={handleSelectTab} />
            <InstallAndRequirementsSection t={t} totalApps={totalApps} />
            <SocialFollowBanner t={t} />
          </>
        );
    }
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {lang === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
      </a>

      <SplashIntro />
      <CursorFollower />
      <AnnouncementBanner lang={lang} />
      <Header t={t} activeTab={activeTab} onSelectTab={handleSelectTab} edgeBump={edgeBump} />

      {isUnknownRoute ? (
        <NotFound t={t} />
      ) : (
        <main id="main-content" className="tab-main">
          <div key={activeTab} className="tab-panel" role="tabpanel">
            {renderActiveTab()}
          </div>
        </main>
      )}

      <Footer t={t} />
    </div>
  );
}
