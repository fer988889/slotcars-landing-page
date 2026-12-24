import { defineConfig } from 'astro/config';
import { SITE } from './src/config/site.ts';
export default defineConfig({
  site: SITE.url,
  image: {
    domains: ['cdn.slotcarsuy.com'],
  },
  vite: {
    server: {
      allowedHosts: ['.devtunnels.ms'],
    },
  },
});
