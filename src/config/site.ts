export const SITE = {
  name: 'Slotcars',
  alternateName: ['Slotcars Uruguay'],
  description:
    'Alquiler de pistas de slot y carreras en vivo para eventos corporativos, activaciones de marca y cumpleaños. Base en Uruguay, operamos en Latinoamérica.',
  url: 'https://slotcarsuy.com',
  locale: 'es_UY',
  country: 'UY',
  areaServed: ['Uruguay', 'Latinoamérica'],
  social: {
    googleBusiness: 'https://maps.google.com/?cid=3428888694518210522',
    instagram: '',
    youtube: '',
  },
  legalIndexable: true,
} as const;

export const SOCIAL_URLS = Object.values(SITE.social).filter(Boolean);

export const INDEXABLE_PATHS: string[] = [
  '/',
  ...(SITE.legalIndexable ? ['/terms', '/privacy'] : []),
];
