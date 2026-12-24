import type { APIRoute } from 'astro';
import { EVENT_SERVICES, SERVICE_BASE } from '../config/events';
import { FAQS } from '../config/faqs';
import { SECTION } from '../config/sections';
import { SITE, SOCIAL_URLS } from '../config/site';

export const GET: APIRoute = () => {
  const link = (path: string) => new URL(path, SITE.url).href;
  const body = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    SERVICE_BASE.text,
    '',
    '## Servicios',
    '',
    ...EVENT_SERVICES.map(({ schemaName, text }) => `- [${schemaName}](${link(`/#${SECTION.services}`)}): ${text}`),
    '',
    '## Contacto',
    '',
    `- [Agendar una reunión o escribir por WhatsApp](${link(`/#${SECTION.contactForm}`)}): fecha, lugar y cantidad de participantes del evento.`,
    ...SOCIAL_URLS.map((url) => `- [Perfil oficial](${url})`),
    '',
    '## Preguntas frecuentes',
    '',
    ...FAQS.map(({ question, answer }) => `- [${question}](${link(`/#${SECTION.faqs}`)}): ${answer}`),
    '',
    '## Optional',
    '',
    `- [Términos y condiciones](${link('/terms')})`,
    `- [Política de privacidad](${link('/privacy')})`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
