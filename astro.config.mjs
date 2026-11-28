// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Replace with final production domain before launch
  site: 'https://ujjwal-seo.com',

  output: 'static',

  // Never inline bundled <script> modules: lets the CSP use script-src 'self'
  // without 'unsafe-inline' or fragile per-script hashes.
  vite: {
    build: { assetsInlineLimit: 0 },
  },

  integrations: [
    sitemap({
      // Exclude pages marked noIndex — they carry noindex meta tags and
      // should not appear in the sitemap (contradictory signals to Google).
      filter: (page) =>
        !page.includes('/mentions-legales/') &&
        !page.includes('/politique-confidentialite/') &&
        !page.includes('/merci/') &&
        !/\/zones-intervention\/(ille-et-vilaine|mayenne|loire-atlantique|maine-et-loire|seo-[a-z-]+)\/?$/.test(page),
    }),
  ],
});

