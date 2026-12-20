import { useState } from 'react';
import { ArrowRight, Github } from 'lucide-react';
import siteInfo from '../data/site-info.json';
import statsData from '../data/statistics.json';
import { sanitizeExternalUrl } from '../utils/urlSecurity';

export default function HeroSection({ t, totalApps, onNavigate }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 980) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relX * 8, y: relY * -6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 className="hero-title">{t.hero.slogan}</h1>
            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={sanitizeExternalUrl(siteInfo.desktopRepoUrl, '#')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={18} aria-hidden="true" />
                <span>{t.hero.ctaGithub}</span>
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('features')}
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="hero-meta-row">
              <span className="hero-meta-item">
                <span className="hero-meta-dot" aria-hidden="true" />
                {totalApps} {t.install.stats.apps}
              </span>
              <span className="hero-meta-item">
                {statsData.presetProfiles} {t.install.stats.profiles}
              </span>
              <span className="hero-meta-item">PowerShell 5.1+</span>
            </div>
          </div>

          <div
            className="hero-preview-wrap"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1100px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            }}
          >
            <div className="app-window">
              <div className="app-window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-title">AAU Kurulum Asistani — v{siteInfo.version}</span>
                <span style={{ width: '36px' }} aria-hidden="true" />
              </div>
              <div className="app-window-body">
                <img
                  src={`${import.meta.env.BASE_URL}images/screenshots/ana_menu.jpg`}
                  alt={t.hero.previewCaption}
                  width="808"
                  height="640"
                  fetchPriority="high"
                />
              </div>
            </div>
            <p className="hero-preview-caption">{t.hero.previewCaption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
