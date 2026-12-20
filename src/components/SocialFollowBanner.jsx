import { ArrowUpRight, Github, Instagram } from 'lucide-react';
import siteInfo from '../data/site-info.json';
import { sanitizeExternalUrl } from '../utils/urlSecurity';

/**
 * Reusable social media follow banner pointing to the project's official Instagram & GitHub.
 */
export default function SocialFollowBanner({ t }) {
  const banner = t.socialBanner;
  if (!banner) return null;

  return (
    <section className="section social-follow-section" aria-label={banner.title}>
      <div className="container">
        <div className="social-follow-banner">
          <div className="social-follow-copy">
            <span className="eyebrow">{banner.eyebrow}</span>
            <h3 className="social-follow-title">{banner.title}</h3>
            <p className="social-follow-subtitle">{banner.subtitle}</p>
          </div>

          <div className="social-follow-actions">
            <a
              className="btn btn-primary social-follow-ig-btn"
              href={sanitizeExternalUrl(siteInfo.social.instagram, '#')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={17} aria-hidden="true" />
              <span>{banner.instagramBtn}</span>
              <ArrowUpRight size={15} className="social-arrow" aria-hidden="true" />
            </a>

            <a
              className="btn btn-secondary social-follow-gh-btn"
              href={sanitizeExternalUrl(siteInfo.desktopRepoUrl, '#')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} aria-hidden="true" />
              <span>{banner.githubBtn}</span>
              <ArrowUpRight size={15} className="social-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
