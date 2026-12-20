/**
 * Strict URL validation helpers to prevent javascript:, data:, vbscript:,
 * or unencrypted http:// injection via JSON configs or environment variables.
 */
export function isSafeHttpsUrl(value, { allowSameOriginPath = false } = {}) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;

  if (allowSameOriginPath && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname.length > 0 &&
      !parsed.username &&
      !parsed.password
    );
  } catch {
    return false;
  }
}

export function sanitizeExternalUrl(value, fallback = '') {
  return isSafeHttpsUrl(value) ? value.trim() : fallback;
}

export function isAllowedHostUrl(value, allowedHosts) {
  if (!isSafeHttpsUrl(value)) return false;
  try {
    const host = new URL(value.trim()).hostname.toLowerCase();
    return allowedHosts.some((allowed) => host === allowed);
  } catch {
    return false;
  }
}
