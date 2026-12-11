export const GOOGLE_REVIEWS = {
  placeQuery: 'Slotcars Uruguay',
  languageCode: 'es',
  regionCode: 'UY',

  maxReviews: 5,
  minStars: 4,

  defaultCacheDays: 1,
  cacheDirName: '.cache',
  cacheFileName: 'google-reviews.json',

  logPrefix: '[google-reviews]',
} as const;
