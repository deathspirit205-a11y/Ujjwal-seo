# English version of ujjwal-seo.com: decisions and schedule

Owner decisions made on 29 Nov 2026. Emma's full technical plan is summarised below; agents read this file before any English work.

## Owner decisions
| # | Topic | Decision |
|---|---|---|
| 1 | Audience | Expats living in France **and** clients outside France. |
| 2 | Positioning | Freelance SEO & GEO consultant based in Rennes, France, who works remotely with clients anywhere in the world. |
| 3 | Regional and local pages | **Not translated**: zones-intervention pages, Bretagne local guide, Google Maps guide. No English "service area" or city pages. |
| 4 | Rollout pace | One step at a time, never all at once. Each step is fully re-checked and verified before the next one starts. |
| 5 | Prices | Unchanged: euros, quote after a free 30-minute call. |
| 6 | Contact in English | Yes: calls, WhatsApp and email are all answered in English. |
| 7 | Language | British English (`en-GB` in schema and `og:locale`, `hreflang="en"`). |
| 8 | Legal pages | Not translated; the English site links to the French pages, marked "(in French)". |
| 9 | Monthly blog automation | May write in English **only** for topics that are not regional or local. |
| 10 | Social carousels | May promote English articles too (via a separate `/en/articles.json`). |
| 11 | Language switcher | Text only ("EN / FR"), no flags. |
| 12 | Reply time (29 Nov, round 2) | Same everywhere, FR and EN: « sous 24 h ouvrées » / "within 24 working hours". |
| 13 | English local SEO wording | No "Brittany and western France" in the English service description; Ujjwal is presented as a freelance SEO consultant. |
| 14 | "Languages" line on /en/contact/ | Kept. |
| 15 | areaServed | Worldwide (schema: Hugo). |
| 16 | Schema language | Yes (`fr-FR` / `en-GB` `inLanguage`: Hugo). |
| 17 | SEO audit delay | 7 to 14 working days / « 7 à 14 jours ouvrés » everywhere, FR and EN. |
| 18 | English hero | "Grow your business with the right strategy" + "Different business, different strategy" (replaces "Get found on Google and cited by AI"). |
| 19 | Business size (EN) | "small and medium-sized businesses", never "very small". |
| 20 | AI wording (EN) | No AI tool brand names (ChatGPT etc.) on English pages; say "AI automation", "AI-assisted search", "AI assistants". Mention that Ujjwal works with Wix and WordPress. |
| 21 | AI marketing automation (29 Nov, round 3) | "AI automation" means Ujjwal also uses AI to automate business marketing tasks. Said once, simply, where the GEO/AI offer is described ("I also use AI for something else: automating marketing tasks for your business."), kept separate from GEO visibility. No further details until the owner gives them. |
| 22 | Regional mentions in English (29 Nov, round 3) | English pages and the English `llms.txt` section say "Rennes, France" only: no "Brittany", "western France", "Pays de la Loire" or neighbouring towns. In-person meetings: "possible near Rennes". French pages unchanged. |
| 23 | Voice (29 Nov, round 3) | All copy, FR and EN, follows `docs/owner-voice.md` (Ujjwal's own writing): plain words, one everyday comparison per idea, honest about effort, no brochure phrases. |

## Schedule
| Week | Step | Who | Status |
|---|---|---|---|
| 30 Nov – 6 Dec 2026 | Bilingual setup (i18n config, `src/i18n/` map and UI strings, BaseLayout lang/hreflang/og:locale, EN/FR switcher, `/en/404`, `_redirects` rule, sitemap filter) | Théo, then Emma fills strings | Built (Théo + Emma, 29 Nov); not committed |
| 30 Nov – 6 Dec 2026 | **Home page** `/` → `/en/` and **contact** `/contact/` → `/en/contact/` (+ `/en/thank-you/`) | Emma, Marc checks, Hugo schema, Claire verifies | Built and verified 29 Nov (Marc: no fact errors; Claire: ready for owner approval). Owner answers applied 29 Nov (decisions 12–20), then decisions 21–23 and voice rewrite of `/en/`, `/en/contact/`, `/en/thank-you/` (29 Nov); awaiting Hugo's schema part and owner approval; not committed |
| 7 – 13 Dec 2026 | **Service pages** `/services/` and the service pages → `/en/services/…` | Emma, Marc, Hugo, Claire | To do |
| Later, one at a time | About, approach, case studies, book a call | Emma | Not scheduled |
| Later | English blog collection, then selected non-regional articles (SEO vs GEO, core update, SEO audit, Core Web Vitals, internal linking, title tags) | Théo, Emma, Marc | Not scheduled |
| Later | Monthly blog automation in English (non-regional topics only), `/en/articles.json` for the carousels | Théo | Not scheduled |

**Confirmed 29 Nov 2026:** the local SEO service page (`/services/seo-local/` → `/en/services/local-seo/`) **is translated** in week 2 with the other services. Only pages named after zones, cities or regions are excluded.

## Verification for every step
1. `npm run build` passes.
2. Marc checks the English page says exactly what the French page says (prices, delays, method, results), with no added claims.
3. Emma checks lang, hreflang (fr, en, x-default → fr, absolute, both directions), self canonical, switcher target, sitemap, no French leftovers (nav, footer, forms, alt text, aria labels, WhatsApp pre-fill, dates).
4. Claire re-audits the new pages before the owner approves.
5. Nothing is committed or pushed without the owner's go-ahead.

## Technical choices (from Emma's plan)
- French URLs never change; English under `/en/` with English slugs.
- Astro i18n: `defaultLocale: 'fr'`, `locales: ['fr','en']`, `prefixDefaultLocale: false`, **no fallback**.
- One FR↔EN map in `src/i18n/routes.ts`; UI strings in `src/i18n/ui.ts`.
- hreflang in HTML only, and only on pages that have a pair. Don't use the sitemap `i18n` option.
- English blog in a separate `src/content/blog-en/` collection with `translationOf`, so the French `articles.json` and both automations stay unaffected.
- Contact form: same Netlify form `name="contact"` plus a hidden `lang` field; English version posts to `/en/thank-you/`.
- Schema: English pages reuse the existing `#organization`, `#website` and `#person` `@id`s; `inLanguage: 'en-GB'`.
- No automatic redirect by browser language or IP, ever.
