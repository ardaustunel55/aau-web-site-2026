import siteInfo from '../data/site-info.json';
import { isSafeHttpsUrl } from './urlSecurity';

function isValidGoatCounterUrl(value) {
  if (!isSafeHttpsUrl(value)) return false;
  try {
    const parsed = new URL(value.trim());
    const host = parsed.hostname.toLowerCase();
    return host.endsWith('.goatcounter.com') && parsed.pathname === '/count';
  } catch {
    return false;
  }
}

function isAnalyticsEnabled() {
  if (typeof document === 'undefined') return false;
  const endpoint = siteInfo?.analytics?.endpoint?.trim();
  return Boolean(endpoint && isValidGoatCounterUrl(endpoint));
}

/**
 * Loads cookieless, privacy-friendly analytics (GoatCounter) ONLY if configured
 * with a valid HTTPS GoatCounter /count endpoint in src/data/site-info.json.
 */
export function initAnalytics() {
  if (!isAnalyticsEnabled()) return;
  if (document.querySelector('script[data-aau-analytics]')) return;

  const endpoint = siteInfo.analytics.endpoint.trim();
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.referrerPolicy = 'no-referrer';
  script.dataset.aauAnalytics = 'true';
  script.dataset.goatcounter = endpoint;
  script.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(script);
}

/**
 * Reports virtual tab views to GoatCounter when configured, so daily/monthly
 * traffic and most-viewed tabs can be measured without cookies or personal data.
 */
export function trackTabView(tabId) {
  if (!isAnalyticsEnabled()) return;
  if (typeof window === 'undefined' || !window.goatcounter?.count) return;
  try {
    window.goatcounter.count({
      path: `${import.meta.env.BASE_URL}#${tabId}`,
      title: `AAU — ${tabId}`,
    });
  } catch {
    // Never interrupt navigation on analytics errors
  }
}
