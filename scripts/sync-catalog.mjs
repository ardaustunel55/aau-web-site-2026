import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../src/data');

const APPS_URL =
  'https://raw.githubusercontent.com/ardaustunel55/AAU_Kurulum_Asistani/master/data/apps/apps.json';
const PROFILES_URL =
  'https://raw.githubusercontent.com/ardaustunel55/AAU_Kurulum_Asistani/master/data/profiles/profiles.json';

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

const MAX_RESPONSE_BYTES = 2 * 1024 * 1024; // 2 MB sanity limit

async function fetchJsonSafely(url) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'raw.githubusercontent.com') {
    throw new Error(`Blocked unexpected catalog URL: ${url}`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: 'error',
      headers: { 'User-Agent': 'AAU-Web-Catalog-Sync' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} while fetching ${url}`);
    }
    const contentLength = Number(res.headers.get('content-length') || 0);
    if (contentLength > MAX_RESPONSE_BYTES) {
      throw new Error(`Response exceeded max allowed size (${contentLength} bytes)`);
    }
    const raw = await res.text();
    if (raw.length > MAX_RESPONSE_BYTES) {
      throw new Error('Response body exceeded max allowed size');
    }
    return JSON.parse(stripBom(raw));
  } finally {
    clearTimeout(timeout);
  }
}

async function writeFileAtomic(filePath, content) {
  const tmpPath = `${filePath}.tmp`;
  await fs.writeFile(tmpPath, content, 'utf8');
  await fs.rename(tmpPath, filePath);
}

function validateAndDedupeApps(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.applications)) {
    throw new Error('Invalid apps.json schema: missing applications array.');
  }
  if (!Array.isArray(data.categories) || data.categories.length === 0) {
    throw new Error('Invalid apps.json schema: missing categories array.');
  }

  const seen = new Set();
  const deduped = [];
  for (const app of data.applications) {
    if (!app || typeof app !== 'object') continue;
    const id = String(app.Id || '').trim();
    const name = String(app.Name || '').trim();
    if (!id || !name) continue;
    const key = id.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(app);
  }

  if (deduped.length === 0) {
    throw new Error('Validation failed: 0 valid applications found.');
  }

  return {
    ...data,
    applications: deduped,
  };
}

function validateProfiles(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.profiles)) {
    throw new Error('Invalid profiles.json schema: missing profiles array.');
  }
  const enabledCount = data.profiles.filter((p) => p && p.enabled !== false).length;
  if (enabledCount === 0) {
    throw new Error('Validation failed: 0 enabled profiles found.');
  }
  return data;
}

async function main() {
  console.log('[sync-catalog] Fetching desktop catalog from GitHub...');
  const [rawApps, rawProfiles] = await Promise.all([
    fetchJsonSafely(APPS_URL),
    fetchJsonSafely(PROFILES_URL),
  ]);

  const validApps = validateAndDedupeApps(rawApps);
  const validProfiles = validateProfiles(rawProfiles);

  const enabledAppsCount = validApps.applications.filter((a) => a.Enabled !== false).length;
  const enabledProfilesCount = validProfiles.profiles.filter((p) => p.enabled !== false).length;

  await writeFileAtomic(
    path.join(DATA_DIR, 'apps.json'),
    JSON.stringify(validApps, null, 2) + '\n'
  );
  await writeFileAtomic(
    path.join(DATA_DIR, 'profiles.json'),
    JSON.stringify(validProfiles, null, 2) + '\n'
  );

  const statsPath = path.join(DATA_DIR, 'statistics.json');
  const existingStats = JSON.parse(await fs.readFile(statsPath, 'utf8'));
  existingStats.totalApps = enabledAppsCount;
  existingStats.presetProfiles = enabledProfilesCount;
  await writeFileAtomic(statsPath, JSON.stringify(existingStats, null, 2) + '\n');

  console.log(
    `[sync-catalog] Synced ${enabledAppsCount} apps and ${enabledProfilesCount} profiles successfully.`
  );
}

main().catch((err) => {
  console.error('[sync-catalog] Sync aborted; existing catalog preserved:', err.message);
  process.exit(1);
});
