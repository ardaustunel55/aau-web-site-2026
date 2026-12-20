import { useEffect, useMemo } from 'react';
import translations from '../data/translations.json';

/**
 * Detects browser language: Turkish -> 'tr', English -> 'en', unsupported -> 'en'.
 * No manual language toggle is used.
 */
export function detectBrowserLanguage() {
  if (typeof navigator === 'undefined') return 'en';
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || 'en'];

  for (const raw of candidates) {
    if (!raw || typeof raw !== 'string') continue;
    const code = raw.toLowerCase().split(/[-_]/)[0];
    if (code === 'tr') return 'tr';
    if (code === 'en') return 'en';
  }
  return 'en';
}

export function useLanguage() {
  const lang = useMemo(() => detectBrowserLanguage(), []);
  const t = translations[lang] || translations.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    if (t?.seo?.title) {
      document.title = t.seo.title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && t?.seo?.description) {
      metaDesc.setAttribute('content', t.seo.description);
    }
  }, [lang, t]);

  return { lang, t };
}
