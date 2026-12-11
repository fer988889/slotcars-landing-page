import { GOOGLE_REVIEWS } from '../../config/google-reviews';
import type { GoogleReviewsData, ReviewsCacheFile } from '../../types/google-reviews';
import { readEnv } from './env';

const MS_PER_DAY = 86_400_000;
const { logPrefix } = GOOGLE_REVIEWS;

interface CacheLocation {
  fs: typeof import('node:fs/promises');
  dir: string;
  file: string;
}

async function resolveCacheLocation(): Promise<CacheLocation | null> {
  if (typeof process === 'undefined' || typeof process.cwd !== 'function') return null;

  try {
    const [fs, path] = await Promise.all([import('node:fs/promises'), import('node:path')]);
    const dir = readEnv('GOOGLE_REVIEWS_CACHE_DIR') ?? path.join(process.cwd(), GOOGLE_REVIEWS.cacheDirName);

    if (path.resolve(dir).split(path.sep).includes('dist')) {
      console.warn(`${logPrefix} La caché no puede estar dentro de dist/. Se desactiva.`);
      return null;
    }

    return { fs, dir, file: path.join(dir, GOOGLE_REVIEWS.cacheFileName) };
  } catch {
    return null;
  }
}

export async function readCache(): Promise<ReviewsCacheFile | null> {
  const location = await resolveCacheLocation();
  if (!location) return null;

  try {
    return JSON.parse(await location.fs.readFile(location.file, 'utf8')) as ReviewsCacheFile;
  } catch {
    return null;
  }
}

export async function writeCache(data: GoogleReviewsData): Promise<void> {
  const location = await resolveCacheLocation();
  if (!location) return;

  const payload: ReviewsCacheFile = { fetchedAt: Date.now(), data };
  try {
    await location.fs.mkdir(location.dir, { recursive: true });
    await location.fs.writeFile(location.file, JSON.stringify(payload));
  } catch (error) {
    console.warn(`${logPrefix} No se pudo escribir la caché:`, error);
  }
}

function cacheLifetimeMs(): number {
  const days = Number(readEnv('REVIEWS_CACHE_DAYS'));
  const validDays = Number.isFinite(days) && days > 0 ? days : GOOGLE_REVIEWS.defaultCacheDays;
  return validDays * MS_PER_DAY;
}

export function isFresh(cache: ReviewsCacheFile): boolean {
  return Date.now() - cache.fetchedAt < cacheLifetimeMs();
}

export function isForPlace(cache: ReviewsCacheFile, configuredPlaceId: string | undefined): boolean {
  return !configuredPlaceId || cache.data.placeId === configuredPlaceId;
}
