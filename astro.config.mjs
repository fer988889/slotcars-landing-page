import { defineConfig } from 'astro/config';
export default defineConfig({
  image: {
    domains: ['cdn.slotcarsuy.com'],
  },
  vite: {
    server: {
      allowedHosts: ['.trycloudflare.com'],
    },
  },
});
