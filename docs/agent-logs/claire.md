# Claire's work log (`claire-auditor`)

Audits the site (read-only). Newest entry first. Claire adds an entry at the end of every task.

## 2026-11-29 — Final pre-commit recheck (voice rewrite, EN copy, load_style)
**Direction:** "now recheck again everything before commiting"; full dist check after Léa's French home rewrite, Emma's English rewrite, `load_style()`.
**Done:** First `npm run build` failed with a transient ENOENT (stale `dist/.prerender` rename); after `rm -rf dist` it built 45 pages, 0 "* 2" files. Scripted checks: broken hrefs, H1/title/description, JSON-LD parse, FAQPage vs visible text on `/` and `/en/`, hreflang/canonical/lang on 4 pages, sitemap, inline scripts, banner, skip link, `write_post.py` syntax and `load_style()`, git status.
**Files:** none edited (read-only).
**Result:** Ready to commit. 0 broken links, 1 H1 everywhere, 0 invalid JSON-LD, FAQ text matches (6/6 on both), sitemap 28 URLs, banner on 41 pages (absent on 404, merci, en/thank-you, en/404), 0 inline scripts, `load_style()` returns style.md + owner-voice.md.
**Open:** Low only: `/services/` description 136 chars (not touched by this diff); zone page titles 72-83 chars and descriptions 134-177 (pre-existing); short titles on legal/404 pages (pre-existing).

## 2026-11-29 — Re-audit: year-end offer, schema, English copy (pre-commit)
**Direction:** "do recheck and verify all the details as well"; verify offer banner, JSON-LD, regressions, copy before the owner commits.
**Done:** Rebuilt (45 pages); scripted checks over `dist/`: banner presence/language/link on all pages, inline scripts, CSP, offer config and workflow, JSON-LD parse/name/address/inLanguage/Offer, areaServed on `/` and `/en/`, hreflang/canonical/lang on 4 pages, 0 broken internal hrefs, sitemap (28 URLs, no merci/thank-you/404), AI brand names in `dist/en`, reply/audit delay wording.
**Files:** none edited (read-only).
**Result:** Ready. Low notes only: "Réponse sous 24 h." (no « ouvrées ») on `/reserver-un-appel/` and in `balises-title-meta-description-guide.md`; "Brittany"/"western France" still in EN location card and contact note; 31 sync-duplicate "* 2" files in local `dist/` (do not deploy); zone page titles 76-89 chars (pre-existing).
**Open:** items above (Marc/Léa wording, owner for Brittany).

## 2026-11-29 — English week 1 final verification
**Direction:** "do recheck and verify all the details as well" (final verification of `/en/`, `/en/contact/`, `/en/thank-you/`, `/en/404/` and their French pairs before owner approval).
**Done:** Rebuilt (45 pages) and scripted checks over `dist/`: lang, hreflang, canonicals, og:locale, robots, titles/descriptions, headings, alt, every internal href (site-wide, 0 broken), "(in French)" markers, French/English leftovers, switcher targets on all 45 pages, sitemap, form fields, JSON-LD, script tags vs CSP, header CSS at 640 px; French files diffed against the pre-change snapshot.
**Files:** none edited (read-only).
**Result:** Ready for owner approval; no defects, only Low notes (59 sync-duplicate "* 2" files in local dist, header 641-1024 px not rendered, unmarked blog sentence link).
**Open:** Known owner questions only; after deploy check live `/en/xyz` returns the English 404 and `/en/` hreflang in Search Console.

## 2026-11-28 — Full site audit
**Direction:** "audit the site ujjwal-seo.com and report".
**Done:** Audited the live site against the required Google guides; findings grouped by owner (Théo, Hugo, Léa/Marc, Owner).
**Result:** Non-owner items fixed by Théo and the main session (commit 12cf0a1).
**Open:** Owner decisions (public address, official e-mail, GA4 lead tracking, city pages indexing, audit length/results timing).
