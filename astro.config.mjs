// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sanikasurose.me',
  output: 'static',
  adapter: vercel({
    // Doc 3 §6 — locked: Vercel Analytics (cookie-free page views)
    webAnalytics: { enabled: true },
  }),
  integrations: [sitemap()],
});
