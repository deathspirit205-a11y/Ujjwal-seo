// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Replace with final production domain before launch
  site: 'https://ujjwal-seo.com',

  output: 'static',

  // French is the default locale (no prefix); English lives under /en/.
  // No fallback: a missing English page is a real 404, never a French copy.
  // The visitor's language is never detected or redirected automatically.
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },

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
        !page.includes('/en/thank-you/') &&
        !page.includes('/en/404') &&
        !/\/zones-intervention\/(ille-et-vilaine|mayenne|loire-atlantique|maine-et-loire|seo-(?!(?:rennes|fougeres)\/?$)[a-z-]+)\/?$/.test(page),
    }),
  ],
});

