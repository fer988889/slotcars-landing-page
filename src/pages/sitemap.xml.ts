import type { APIRoute } from 'astro';
import { INDEXABLE_PATHS, SITE } from '../config/site';

export const GET: APIRoute = () => {
  const urls = INDEXABLE_PATHS.map((path) => `  <url><loc>${new URL(path, SITE.url).href}</loc></url>`);
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
