import { GOOGLE_REVIEWS } from '../../config/google-reviews';
import type { GoogleReview, GoogleReviewsData } from '../../types/google-reviews';
import { isForPlace, isFresh, readCache, writeCache } from './cache';
import { readEnv } from './env';
import { fetchReviewsData } from './places-api';

const { logPrefix } = GOOGLE_REVIEWS;

export async function getGoogleReviews(): Promise<GoogleReviewsData | null> {
  const apiKey = readEnv('GOOGLE_PLACES_API_KEY');
  const configuredPlaceId = readEnv('GOOGLE_PLACE_ID');

  const cache = await readCache();
  const sameLocalCache = cache && isForPlace(cache, configuredPlaceId) ? cache : null;
  const staleData = sameLocalCache?.data ?? null;

  if (sameLocalCache && isFresh(sameLocalCache)) {
    console.log(`${logPrefix} Usando caché, sin llamar a Google.`);
    return sameLocalCache.data;
  }

  if (!apiKey) return staleData;

  try {
    console.log(`${logPrefix} Llamando a Google Places...`);
    const fetched = await fetchReviewsData(apiKey, configuredPlaceId ?? sameLocalCache?.data.placeId);
    const data = { ...fetched, reviews: selectReviews(fetched.reviews) };
    await writeCache(data);
    return data;
  } catch (error) {
    console.warn(`${logPrefix} Falló la consulta a Google:`, error);
    return staleData;
  }
}

function selectReviews(reviews: GoogleReview[]): GoogleReview[] {
  const { minStars, maxReviews } = GOOGLE_REVIEWS;

  return reviews
    .filter((review) => review.text && review.rating >= minStars)
    .sort((a, b) => b.publishedAt - a.publishedAt)
    .slice(0, maxReviews);
}
