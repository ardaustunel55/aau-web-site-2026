import {
  ArchiveRestore,
  Cpu,
  Database,
  Layers,
  MonitorCog,
  PackageCheck,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  Trash2,
  Wand2,
} from 'lucide-react';
import featuresData from '../data/features.json';

const ICON_MAP = {
  PackageCheck,
  Wand2,
  ShieldCheck,
  SlidersHorizontal,
  Layers,
  Terminal,
  Trash2,
  ArchiveRestore,
  Cpu,
  Database,
  MonitorCog,
};

export default function FeaturesSection({ lang, t }) {
  const featured = Array.isArray(featuresData?.featured) ? featuresData.featured : [];
  const secondary = Array.isArray(featuresData?.secondary) ? featuresData.secondary : [];

  return (
    <section id="features" className="section section-alt">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">{t.features.eyebrow}</span>
          <h2 className="section-title">{t.features.title}</h2>
          <p className="section-subtitle">{t.features.subtitle}</p>
        </div>

        <div className="featured-grid">
          {featured.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || PackageCheck;
            const accentClass = item.accent && item.accent !== 'blue' ? `accent-${item.accent}` : '';
            const highlights = item.highlights?.[lang] || item.highlights?.tr || [];

            return (
              <article
                key={item.id}
                className={`featured-card reveal ${idx < 2 ? 'is-wide' : ''}`}
              >
                <div>
                  <div className="featured-card-top">
                    <span className={`feature-icon-box ${accentClass}`} aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="feature-tag">{item.tag?.[lang] || item.tag?.tr}</span>
                  </div>
                  <h3 style={{ marginTop: '16px' }}>
                    {item.title?.[lang] || item.title?.tr}
                  </h3>
                  <p>{item.description?.[lang] || item.description?.tr}</p>
                </div>

                {highlights.length > 0 && (
                  <div className="feature-pills">
                    {highlights.map((hl) => (
                      <span key={hl} className="feature-pill">
                        {hl}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="secondary-features-header reveal">
          <h3>{t.features.secondaryTitle}</h3>
          <p>{t.features.secondarySubtitle}</p>
        </div>

        <div className="secondary-grid">
          {secondary.map((item) => {
            const Icon = ICON_MAP[item.icon] || Terminal;
            const accentClass = item.accent ? `accent-${item.accent}` : '';
            return (
              <article key={item.id} className="secondary-card reveal">
                <span className={`secondary-icon ${accentClass}`} aria-hidden="true">
                  <Icon size={18} />
                </span>
                <div>
                  <h4>{item.title?.[lang] || item.title?.tr}</h4>
                  <p>{item.description?.[lang] || item.description?.tr}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
