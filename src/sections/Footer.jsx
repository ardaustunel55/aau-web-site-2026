import { Github, Instagram, Linkedin } from 'lucide-react';
import siteInfo from '../data/site-info.json';
import { sanitizeExternalUrl } from '../utils/urlSecurity';

export default function Footer({ t }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="AAU Kurulum Asistanı"
              width="28"
              height="28"
            />
            <span>{siteInfo.appName}</span>
          </div>

          <div className="footer-social-links" aria-label={t.contact.socialLabel}>
            <a
              href={sanitizeExternalUrl(siteInfo.developer.github, '#')}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-pill"
            >
              <Github size={15} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={sanitizeExternalUrl(siteInfo.social.instagram, '#')}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-pill"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>Instagram</span>
            </a>
            <a
              href={sanitizeExternalUrl(siteInfo.developer.linkedin, '#')}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-pill"
            >
              <Linkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {siteInfo.developer.name} — {t.footer.rights}
          </span>
          <span className="footer-kb-hint">{t.hero.keyboardHint}</span>
          <span>
            v{siteInfo.version} • {t.footer.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
