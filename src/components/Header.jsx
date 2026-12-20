import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import siteInfo from '../data/site-info.json';
import { sanitizeExternalUrl } from '../utils/urlSecurity';

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'features', key: 'features' },
  { id: 'about', key: 'about' },
  { id: 'contact', key: 'contact' },
];

export default function Header({ t, activeTab, onSelectTab, edgeBump }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const [bumpClass, setBumpClass] = useState('');
  const navRef = useRef(null);
  const tabRefs = useRef({});
  const bumpTimerRef = useRef(null);

  const updatePill = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    const container = navRef.current;
    if (!activeEl || !container) return;
    const width = activeEl.offsetWidth;
    if (width <= 0) return;
    setPillStyle({
      left: activeEl.offsetLeft,
      width,
      opacity: 1,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    updatePill();
    if (
      navRef.current &&
      document.activeElement &&
      navRef.current.contains(document.activeElement)
    ) {
      const activeEl = tabRefs.current[activeTab];
      if (activeEl && document.activeElement !== activeEl) {
        activeEl.focus({ preventScroll: true });
      }
    }
  }, [updatePill, t, activeTab]);

  useEffect(() => {
    if (!edgeBump?.dir) return;
    if (bumpTimerRef.current) clearTimeout(bumpTimerRef.current);
    setBumpClass('');
    const raf = requestAnimationFrame(() => {
      if (navRef.current) {
        // Force reflow so rapid repeated edge presses replay the bump cleanly
        void navRef.current.offsetWidth;
      }
      setBumpClass(edgeBump.dir === 'right' ? 'is-bump-right' : 'is-bump-left');
      bumpTimerRef.current = setTimeout(() => {
        setBumpClass('');
      }, 360);
    });
    return () => {
      cancelAnimationFrame(raf);
      if (bumpTimerRef.current) clearTimeout(bumpTimerRef.current);
    };
  }, [edgeBump]);

  useEffect(() => {
    const onResize = () => updatePill();
    window.addEventListener('resize', onResize);

    let observer;
    if (typeof ResizeObserver !== 'undefined' && navRef.current) {
      observer = new ResizeObserver(() => updatePill());
      observer.observe(navRef.current);
    }

    const fontTimer = setTimeout(updatePill, 250);
    return () => {
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
      clearTimeout(fontTimer);
    };
  }, [updatePill]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleTabClick = (e, id) => {
    e.preventDefault();
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            className="brand"
            href="#home"
            onClick={(e) => handleTabClick(e, 'home')}
          >
            <img
              className="brand-logo"
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="AAU Kurulum Asistanı"
              width="34"
              height="34"
            />
            <span className="brand-text">{siteInfo.appName}</span>
          </a>

          <nav
            ref={navRef}
            className={`nav-glass ${bumpClass}`}
            role="tablist"
            aria-label={t.nav.mainMenu}
          >
            <span
              className="nav-glass-indicator"
              aria-hidden="true"
              style={{
                transform: `translateX(${pillStyle.left}px)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
            />
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                ref={(el) => {
                  tabRefs.current[item.id] = el;
                }}
                href={`#${item.id}`}
                role="tab"
                aria-selected={activeTab === item.id}
                className={`nav-glass-link ${activeTab === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleTabClick(e, item.id)}
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              className="btn btn-secondary btn-sm header-github-btn"
              href={sanitizeExternalUrl(siteInfo.desktopRepoUrl, '#')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.github}
            >
              <Github size={16} aria-hidden="true" />
              <span className="header-github-text">{t.nav.github}</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-label={t.nav.mobileMenu}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-glass">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link ${activeTab === item.id ? 'is-active' : ''}`}
              onClick={(e) => handleTabClick(e, item.id)}
              tabIndex={mobileOpen ? 0 : -1}
            >
              <span>{t.nav[item.key]}</span>
              {activeTab === item.id && <span className="mobile-active-dot" aria-hidden="true" />}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
