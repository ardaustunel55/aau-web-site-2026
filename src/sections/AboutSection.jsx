import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Scale,
  Sparkles,
} from 'lucide-react';
import siteInfo from '../data/site-info.json';
import statsData from '../data/statistics.json';
import extrasData from '../data/extras.json';
import { sanitizeExternalUrl } from '../utils/urlSecurity';

export default function AboutSection({ lang, t }) {
  const { developer } = siteInfo;
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(extrasData.faq?.[0]?.id || null);

  const projectFacts = [
    { icon: '🏷️', label: t.about.facts.version, value: `v${siteInfo.version}` },
    { icon: '🪟', label: t.about.facts.platform, value: statsData.supportedWindows },
    { icon: '⚙️', label: t.about.facts.stack, value: 'PowerShell · WinGet' },
    { icon: '📄', label: t.about.facts.license, value: siteInfo.license },
  ];

  const changelogItems = extrasData.summary?.[lang] || extrasData.summary?.tr || [];
  const faqItems = Array.isArray(extrasData.faq) ? extrasData.faq : [];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="section-title">{t.about.title}</h2>
          <p className="section-subtitle">{t.about.subtitle}</p>
        </div>

        <div className="about-v2-stack">
          {/* Developer Identity Card */}
          <header className="about-dev-banner">
            <div className="about-dev-identity">
              <div className="about-dev-photo">
                {developer.photo ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${developer.photo}`}
                    alt={developer.name}
                    width="88"
                    height="88"
                  />
                ) : (
                  <span>{developer.initials}</span>
                )}
              </div>
              <div className="about-dev-meta">
                <h3>{developer.name}</h3>
                <p className="about-dev-role">{developer.role?.[lang] || developer.role?.tr}</p>
                <p className="about-dev-bio">{developer.bio?.[lang] || developer.bio?.tr}</p>
              </div>
            </div>

            <div className="about-dev-socials">
              <a
                className="about-social-btn"
                href={sanitizeExternalUrl(developer.github, '#')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={14} className="social-arrow" aria-hidden="true" />
              </a>
              <a
                className="about-social-btn"
                href={sanitizeExternalUrl(developer.instagram, '#')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={16} aria-hidden="true" />
                <span>Instagram</span>
                <ArrowUpRight size={14} className="social-arrow" aria-hidden="true" />
              </a>
              <a
                className="about-social-btn"
                href={sanitizeExternalUrl(developer.linkedin, '#')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} className="social-arrow" aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Balanced 2-Column Story & Principles */}
          <div className="about-v2-grid">
            <article className="about-panel">
              <h3>{t.about.storyTitle}</h3>
              <p className="about-panel-text">{t.about.storyP1}</p>
              <p className="about-panel-text">{t.about.storyP2}</p>

              <div className="about-panel-actions">
                <a
                  className="btn btn-secondary btn-sm"
                  href={sanitizeExternalUrl(siteInfo.desktopRepoUrl, '#')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Code2 size={15} aria-hidden="true" />
                  <span>{t.about.sourceCodeBtn}</span>
                </a>
                <a
                  className="btn btn-secondary btn-sm"
                  href={sanitizeExternalUrl(siteInfo.licenseUrl, '#')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Scale size={15} aria-hidden="true" />
                  <span>{t.about.licenseBtn}</span>
                </a>
              </div>
            </article>

            <article className="about-panel">
              <h3>{t.about.principlesTitle}</h3>
              <ul className="about-principles">
                {t.about.principles.map((item) => (
                  <li key={item}>
                    <span className="about-check-dot" aria-hidden="true">
                      <Check size={13} strokeWidth={2.8} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* 4-Column Project Facts Strip */}
          <div className="about-facts-strip">
            {projectFacts.map((fact) => (
              <div key={fact.label} className="about-fact-tile">
                <span className="about-fact-k">
                  <span aria-hidden="true">{fact.icon}</span> {fact.label}
                </span>
                <span className="about-fact-v">{fact.value}</span>
              </div>
            ))}
          </div>

          {/* Collapsible Release Notes (Changelog) Summary */}
          <div className={`disclosure-card ${changelogOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="disclosure-trigger"
              aria-expanded={changelogOpen}
              onClick={() => setChangelogOpen((prev) => !prev)}
            >
              <div className="disclosure-title-group">
                <span className="disclosure-icon" aria-hidden="true">
                  <Sparkles size={16} />
                </span>
                <div>
                  <strong>{t.about.changelogTitle}</strong>
                  <span>{t.about.changelogSubtitle}</span>
                </div>
              </div>
              <div className="disclosure-meta">
                <span className="disclosure-date">{extrasData.date}</span>
                <ChevronDown size={17} className="disclosure-chevron" aria-hidden="true" />
              </div>
            </button>

            {changelogOpen && (
              <ul className="changelog-list">
                {changelogItems.map((entry) => (
                  <li key={entry}>
                    <span className="changelog-dot" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* FAQ Accordion */}
          <div className="faq-section">
            <div className="faq-header">
              <h3>{t.about.faqTitle}</h3>
              <p>{t.about.faqSubtitle}</p>
            </div>
            <div className="faq-list">
              {faqItems.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className={`faq-card ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    >
                      <span>{item.question?.[lang] || item.question?.tr}</span>
                      <ChevronDown size={16} className="disclosure-chevron" aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <p>{item.answer?.[lang] || item.answer?.tr}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
