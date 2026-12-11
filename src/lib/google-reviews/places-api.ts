import { GOOGLE_REVIEWS } from '../../config/google-reviews';
import type {
  GoogleReview,
  GoogleReviewsData,
  PlacesApiPlace,
  PlacesApiReview,
  PlacesApiSearchResponse,
} from '../../types/google-reviews';

const PLACES_API_URL = 'https://places.googleapis.com/v1';
const DETAILS_FIELDS = 'rating,userRatingCount,googleMapsUri,reviews';

async function requestPlaces<T>(label: string, url: string, apiKey: string, fieldMask: string, body?: object): Promise<T> {
  const response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': fieldMask,
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) throw new Error(`${label} ${response.status}: ${await response.text()}`);
  return (await response.json()) as T;
}

async function findPlaceId(apiKey: string): Promise<string> {
  const { placeQuery, languageCode, regionCode } = GOOGLE_REVIEWS;

  const result = await requestPlaces<PlacesApiSearchResponse>(
    'Text Search',
    `${PLACES_API_URL}/places:searchText`,
    apiKey,
    'places.id',
    {
      textQuery: placeQuery,
      languageCode,
      regionCode,
      includePureServiceAreaBusinesses: true,
    },
  );

  const placeId = result.places?.[0]?.id;
  if (!placeId) throw new Error(`Text Search sin resultados para "${placeQuery}"`);
  return placeId;
}

function toGoogleReview(review: PlacesApiReview): GoogleReview {
  return {
    author: review.authorAttribution?.displayName ?? 'Usuario de Google',
    url: review.googleMapsUri ?? review.authorAttribution?.uri,
    rating: review.rating ?? 0,
    text: (review.text?.text ?? review.originalText?.text ?? '').trim(),
    when: review.relativePublishTimeDescription ?? '',
    publishedAt: review.publishTime ? Date.parse(review.publishTime) : 0,
  };
}

export async function fetchReviewsData(apiKey: string, knownPlaceId?: string): Promise<GoogleReviewsData> {
  const placeId = knownPlaceId ?? (await findPlaceId(apiKey));

  const place = await requestPlaces<PlacesApiPlace>(
    'Place Details',
    `${PLACES_API_URL}/places/${placeId}?languageCode=${GOOGLE_REVIEWS.languageCode}`,
    apiKey,
    DETAILS_FIELDS,
  );

  return {
    placeId,
    rating: place.rating ?? 0,
    total: place.userRatingCount ?? 0,
    mapsUrl: place.googleMapsUri ?? `https://www.google.com/maps/place/?q=place_id:${placeId}`,
    reviews: (place.reviews ?? []).map(toGoogleReview),
  };
}
