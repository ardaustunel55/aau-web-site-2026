import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  Github,
  Instagram,
  Lightbulb,
  Linkedin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import siteInfo from '../data/site-info.json';

import { isAllowedHostUrl, isSafeHttpsUrl, sanitizeExternalUrl } from '../utils/urlSecurity';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 1500;
const COOLDOWN_MS = 15000;
const SUBJECT_KEYS = ['general', 'bug', 'feature', 'other'];
const ALLOWED_CONTACT_HOSTS = ['formspree.io', 'api.web3forms.com', 'formsubmit.co'];

function getConfiguredEndpoints() {
  const envEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
  const candidates = [];

  if (envEndpoint) {
    envEndpoint
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((url) => candidates.push(url));
  }

  if (Array.isArray(siteInfo?.contact?.endpoints)) {
    siteInfo.contact.endpoints
      .map((s) => String(s || '').trim())
      .filter(Boolean)
      .forEach((url) => {
        if (!candidates.includes(url)) candidates.push(url);
      });
  }

  const single = siteInfo?.contact?.endpoint?.trim();
  if (single && !candidates.includes(single)) {
    candidates.push(single);
  }

  // Strictly enforce HTTPS and allowlisted form relay hosts
  return candidates.filter(
    (url) => isSafeHttpsUrl(url) && isAllowedHostUrl(url, ALLOWED_CONTACT_HOSTS)
  );
}

export default function ContactSection({ t }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const mountedAtRef = useRef(Date.now());
  const dropdownRef = useRef(null);

  const endpoints = getConfiguredEndpoints();
  const isConfigured = endpoints.length > 0;

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = setInterval(() => {
      setCooldownLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownLeft]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  const validateField = (field, value) => {
    const trimmed = String(value || '').trim();
    if (field === 'name' && !trimmed) return t.contact.errors.nameRequired;
    if (field === 'email') {
      if (!trimmed) return t.contact.errors.emailRequired;
      if (!EMAIL_REGEX.test(trimmed)) return t.contact.errors.emailInvalid;
    }
    if (field === 'message' && trimmed.length < 10) {
      return t.contact.errors.messageRequired;
    }
    return '';
  };

  const validateAll = () => {
    const nextErrors = {};
    ['name', 'email', 'message'].forEach((field) => {
      const msg = validateField(field, form[field]);
      if (msg) nextErrors[field] = msg;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field) => () => {
    const msg = validateField(field, form[field]);
    if (msg) {
      setErrors((prev) => ({ ...prev, [field]: msg }));
    }
  };

  const handleSelectSubject = (key) => {
    setForm((prev) => ({ ...prev, subject: key }));
    setDropdownOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website.trim() !== '') return;
    if (Date.now() - mountedAtRef.current < 1200) return;
    if (cooldownLeft > 0) return;

    if (!validateAll()) return;

    if (!isConfigured) {
      setStatus('unconfigured');
      return;
    }

    setStatus('sending');
    const allowedKey = SUBJECT_KEYS.includes(form.subject) ? form.subject : 'general';
    const payload = {
      name: form.name.trim().slice(0, 100),
      email: form.email.trim().slice(0, 160),
      subject: `[AAU Web] ${t.contact.subjects[allowedKey]}`,
      message: form.message.trim().slice(0, MAX_MESSAGE_LENGTH),
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const results = await Promise.allSettled(
        endpoints.map((url) =>
          fetch(url, {
            method: 'POST',
            signal: controller.signal,
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
          }).then((res) => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res;
          })
        )
      );

      if (!results.some((r) => r.status === 'fulfilled')) {
        throw new Error('All contact endpoints failed');
      }

      setStatus('success');
      setForm({ name: '', email: '', subject: 'general', message: '', website: '' });
      setErrors({});
      setCooldownLeft(Math.round(COOLDOWN_MS / 1000));
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-v2-grid">
          <form className="contact-v2-form" onSubmit={handleSubmit} noValidate>
            {status === 'success' && (
              <div className="form-alert is-success" role="status">
                <CheckCircle2 size={17} style={{ flexShrink: 0 }} aria-hidden="true" />
                <span>{t.contact.successMessage}</span>
              </div>
            )}
            {status === 'error' && (
              <div className="form-alert is-error" role="alert">
                {t.contact.submitError}
              </div>
            )}
            {!isConfigured && status === 'unconfigured' && (
              <div className="form-alert is-warning" role="note">
                {t.contact.unconfiguredNotice}
              </div>
            )}

            <div className="honeypot-field" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange('website')}
              />
            </div>

            <div className="contact-v2-row">
              <div className="form-field">
                <label htmlFor="contact-name">{t.contact.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  maxLength={100}
                  className={`form-input ${errors.name ? 'has-error' : ''}`}
                  placeholder={t.contact.namePlaceholder}
                  value={form.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                  required
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">{t.contact.emailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  maxLength={160}
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  placeholder={t.contact.emailPlaceholder}
                  value={form.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                  required
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            {/* Premium Custom Topic Dropdown */}
            <div className="form-field">
              <label id="contact-subject-label">{t.contact.subjectLabel}</label>
              <div ref={dropdownRef} className={`custom-select ${dropdownOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="custom-select-trigger"
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  aria-labelledby="contact-subject-label"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                >
                  <span>{t.contact.subjects[form.subject]}</span>
                  <ChevronDown size={16} className="custom-select-chevron" aria-hidden="true" />
                </button>

                {dropdownOpen && (
                  <ul
                    className="custom-select-menu"
                    role="listbox"
                    aria-labelledby="contact-subject-label"
                  >
                    {SUBJECT_KEYS.map((key) => {
                      const isSelected = form.subject === key;
                      return (
                        <li key={key} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            className={`custom-select-option ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => handleSelectSubject(key)}
                          >
                            <span>{t.contact.subjects[key]}</span>
                            {isSelected && <Check size={15} className="custom-select-check" aria-hidden="true" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            <div className="form-field form-field-grow">
              <div className="form-label-row">
                <label htmlFor="contact-message">{t.contact.messageLabel}</label>
                <span className="char-counter">
                  {form.message.length} / {MAX_MESSAGE_LENGTH}
                </span>
              </div>
              <textarea
                id="contact-message"
                className={`form-textarea contact-v2-textarea ${errors.message ? 'has-error' : ''}`}
                placeholder={t.contact.messagePlaceholder}
                value={form.message}
                maxLength={MAX_MESSAGE_LENGTH}
                onChange={handleChange('message')}
                onBlur={handleBlur('message')}
                aria-invalid={Boolean(errors.message)}
                required
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <div className="form-footer-row">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === 'sending' || cooldownLeft > 0}
              >
                <Send size={15} aria-hidden="true" />
                <span>
                  {status === 'sending'
                    ? t.contact.sending
                    : cooldownLeft > 0
                    ? `${t.contact.waitLabel} (${cooldownLeft}s)`
                    : t.contact.submit}
                </span>
              </button>

              <span className="form-privacy-note">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>{t.contact.privacyNote}</span>
              </span>
            </div>
          </form>

          <aside className="contact-v2-aside">
            <div>
              <h3 className="contact-aside-heading">
                <span className="contact-aside-heading-icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <span>{t.contact.githubCardTitle}</span>
              </h3>
              <p className="contact-v2-aside-desc">{t.contact.githubCardDesc}</p>

              <div className="contact-action-cards">
                <a
                  className="contact-action-card"
                  href={sanitizeExternalUrl(`${siteInfo.issuesUrl}?labels=bug`, '#')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-action-icon is-bug" aria-hidden="true">
                    <Bug size={18} />
                  </span>
                  <span className="contact-action-copy">
                    <strong>{t.contact.bugReportBtn}</strong>
                    <span>{t.contact.bugReportDesc}</span>
                  </span>
                  <ArrowUpRight size={15} className="social-arrow" aria-hidden="true" />
                </a>

                <a
                  className="contact-action-card"
                  href={sanitizeExternalUrl(`${siteInfo.issuesUrl}?labels=enhancement`, '#')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-action-icon is-idea" aria-hidden="true">
                    <Lightbulb size={18} />
                  </span>
                  <span className="contact-action-copy">
                    <strong>{t.contact.featureRequestBtn}</strong>
                    <span>{t.contact.featureRequestDesc}</span>
                  </span>
                  <ArrowUpRight size={15} className="social-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="contact-social-strip">
              <span className="contact-social-label">{t.contact.socialLabel}</span>
              <div className="contact-social-btns">
                <a
                  href={sanitizeExternalUrl(siteInfo.developer.github, '#')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github size={17} aria-hidden="true" />
                </a>
                <a
                  href={sanitizeExternalUrl(siteInfo.social.instagram, '#')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <Instagram size={17} aria-hidden="true" />
                </a>
                <a
                  href={sanitizeExternalUrl(siteInfo.developer.linkedin, '#')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
