import { MEDIA } from '../config/media';
import { EVENT_SERVICES } from '../config/events';
import { SITE, SOCIAL_URLS } from '../config/site';

const id = (hash: string) => `${SITE.url}/#${hash}`;
const places = SITE.areaServed.map((name) => ({ '@type': 'Place', name }));

export function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': id('organization'),
        name: SITE.name,
        alternateName: [...SITE.alternateName],
        url: SITE.url,
        logo: {
          '@type': 'ImageObject',
          url: MEDIA.logoSquare,
          width: 800,
          height: 800,
        },
        description: SITE.description,
        areaServed: places,
        ...(SOCIAL_URLS.length > 0 && { sameAs: SOCIAL_URLS }),
      },
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url: SITE.url,
        name: SITE.name,
        inLanguage: 'es',
        publisher: { '@id': id('organization') },
      },
      ...EVENT_SERVICES.map(({ schemaName, text }, i) => ({
        '@type': 'Service',
        '@id': id(`service-${i + 1}`),
        name: schemaName,
        serviceType: 'Alquiler de pista de slot para eventos',
        description: text,
        provider: { '@id': id('organization') },
        areaServed: places,
        url: SITE.url,
      })),
    ],
  };
}
