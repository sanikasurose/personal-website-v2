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
  // harness pages stay out of the locked 11-URL sitemap (Doc 3 §2/§4)
  integrations: [sitemap({ filter: (page) => !page.includes('/template-demo') })],
});
