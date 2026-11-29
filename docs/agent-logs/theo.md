# Théo's work log (`theo-developer`)

Code changes, performance, redirects, headers. Newest entry first. Théo adds an entry at the end of every task.

## 2026-11-29 — Year-end offer 2026 (banner FR + EN, owner until removal)
**Direction:** owner: "lets provide the year ending scheme as 50% off for those who contact before 2027 and this we will only keep until the end of december after we will rremove it so handover this to one agent and keep it. this can go also in french as well". Terms: first service only; contact before 31 Dec 2026; new clients only; banner on every page.
**Done:** `OfferBanner.astro` (bar variant in BaseLayout, note variant above the form on both contact pages), strings `offer.text` FR/EN exactly as in `docs/year-end-offer.md`, single end-date constant in `src/config/offer.ts` (build gate), external script `src/scripts/offer-expiry.ts` (bundled to /_astro, sets `hidden` after `data-offer-end`), `noOffer` prop on BaseLayout used by 404, merci, en/404, en/thank-you. Workflow `offer-reminder.yml` (cron `0 8 1 1 *` + manual, only acts from 2027-01, label `offer`, no duplicate if open one exists, issues: write).
**Files:** `src/config/offer.ts`, `src/components/OfferBanner.astro`, `src/scripts/offer-expiry.ts`, `src/i18n/ui.ts`, `src/layouts/BaseLayout.astro`, `src/pages/{404,merci,contact}.astro`, `src/pages/en/{404,thank-you,contact}.astro`, `.github/workflows/offer-reminder.yml`, `docs/year-end-offer.md`.
**Result:** build passes, 45 pages, no warnings. Banner present with correct language and link on FR/EN pages and legal pages; absent on 404/merci/thank-you; no inline script. Simulated expiry (end date set to Nov 2026): no banner or contact line in dist, then restored. Not render-checked in a browser (bar is a wrapping text line using design tokens).
**Open:** removal on 1 Jan 2027 (checklist in the workflow issue and `docs/year-end-offer.md`); deploy before the owner wants it live; the existing Offer schema in `reserver-un-appel` is older and untouched.

## 2026-11-29 — Small fixes done by the main session (for Théo's record)
**Direction:** owner: "do recheck and verify all the details as well" (week 1 verification).
**Done:** Claire's low notes: checked the header by rendering at 375 px and 680 px (no overflow, switcher and CTA fit); fixed a pre-existing bug where the edge of the hidden skip link showed as a thin bar at the top of every page (`.skip-link` transform now moves it fully off-screen; still appears on keyboard focus); marked the "read them on the blog" link on `/en/` as "(in French)"; deleted `dist/` and rebuilt clean (no sync duplicates).
**Files:** `src/styles/global.css`, `src/pages/en/index.astro`.
**Result:** build passes, 45 pages.
**Open:** none.

## 2026-11-29 — English version, week 1: bilingual infrastructure
**Direction:** "Yes, start week 1" (after the owner decided: "first home page contact page and service page but do not do all at once maybe do home page this coming week and week after service page and do recheck and verify all the details as well"; "lets say british english"; "switcher is text is better"; "yes legal pages will be link to french version"). Scope for this step: infrastructure only, no English page content, no service pages.
**Done:** Astro i18n config (fr default, en, no prefix for fr, no fallback); sitemap filter excludes `/en/thank-you/` and `/en/404`; `src/i18n/routes.ts` (FR/EN map, `getLang`, `getAlternate`, `hasAlternate`, `hasHreflang`, `getSwitchTarget`, `localizeHref`); `src/i18n/ui.ts` (`t(lang,key)`, FR exact, EN draft British); BaseLayout `lang`, `og:locale` / `og:locale:alternate`, hreflang fr/en/x-default; text EN/FR switcher in header and mobile menu; Footer (EN: no zones column, legal links "(in French)", links to French pages when no EN pair); ContactForm `lang` hidden field + EN action `/en/thank-you/`; `/en/404`; `_redirects` rule; BlogCard date locale-aware. hreflang and switcher only use a map entry when its English page file exists in `src/pages/en/` (checked with `import.meta.glob`), so nothing points to a missing page. Tested with temporary EN stubs (removed).
**Files:** `astro.config.mjs`, `public/_redirects`, `src/i18n/routes.ts`, `src/i18n/ui.ts`, `src/layouts/BaseLayout.astro`, `src/components/{Header,Footer,ContactForm,BlogCard}.astro`, `src/pages/en/404.astro`.
**Result:** Build passes, no warnings. French diff vs the previous build: only the switcher links, `data-label-open/close` on the hamburger button, hidden `lang` input in the contact form, asset hashes, and `&` / `'` now escaped as `&amp;` / `&#39;` in footer text (same rendered text). Sitemap unchanged. No commit.
**Open:** `/en/404` is built as `/en/404/index.html` (Astro only special-cases the root 404), so the rule is `/en/*  /en/404/index.html  404` instead of `/en/404.html`. Emma reviews every `en` value in `ui.ts` and adds map entries; Hugo: schema for EN pages and `inLanguage: 'en-GB'`.

## 2026-11-28 — Audit fixes
**Direction:** "Fix all non-owner items" from Claire's audit.
**Done:** WebP hero images (800/1600) in `<picture>`, self-hosted fonts, CSP in `public/_headers` (`assetsInlineLimit: 0`), page titles, blog byline linking to /a-propos/.
**Files:** `astro.config.mjs`, `public/_headers`, `public/assets/hero/`, HomeHero/PageHero/SearchLandscapeHero, BaseLayout, 404, legal pages, `blog/[...slug].astro`.
**Result:** Committed and pushed as 12cf0a1.
