// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    sitemap({
      // Leave out the 404 pages and the English-only legacy /features page (both noindex).
      filter: (page) => !/\/(404|features)\/?$/.test(page),
      lastmod: new Date(),
      i18n: { defaultLocale: 'en', locales: { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN', or: 'or-IN' } },
    }),
  ],
  site: "https://farmworkindia.com",
  base: "/"
});