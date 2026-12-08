# Marc's work log (`marc-reviewer`)

Fact-checks and reviews content. Newest entry first. Marc adds an entry at the end of every task.

## 2026-12-08 — Review of monthly article PR #5 (AI Overviews)
**Direction:** "Yes, Marc reviews": read-only review of `ai-overviews-impact-petite-entreprise.md` (PR #5, worktree in scratchpad) before the owner merges.
**Done:** Fetched Google's two 1 Dec 2026 Search Central posts, Search Status Dashboard, GPO and Keywords Everywhere pages; checked internal links, word count, title lengths, image, typography, AI names.
**Files:** none edited (log only).
**Result:** Merge after fixes. Verified: 1 Dec Search Console clicks/CTR, 20 % buckets, social platforms, same-ranking-systems, running-shoes example, Nov core update end 24 Nov, Dec core update pre-announced, spam update start 8 Dec, GPO 26 % to 80 %, Semrush 79/80. Problems: spam update wrongly tied to "Actions manuelles"; ~2 215 words (limit 1 800); "Generative AI" menu path and "depuis juin" unverified; spam-update duration/scope unverified (SEL 403); GPO weak source and September timing missing; no nbsp.
**Open:** Léa to apply fixes; owner to confirm GBP checklist is acceptable as non-Google-sourced advice.

## 2026-11-29 — Final pre-commit review (voice rewrite FR/EN, footer, offer)
**Direction:** "now recheck again everything before commiting": read-only review of Léa's French home rewrite, Emma's EN home/contact/thank-you, footer taglines, build and dist greps.
**Done:** Read voice guide and logs, diffed all touched FR sources, built, grepped dist, read EN visible text, checked offer typography.
**Files:** none edited.
**Result:** Ready (minor notes). Facts identical (30 min, 24 h ouvrées, 7-14 jours ouvrés, prices, FAQ figures, timings, Soleya Reiki). 0 AI names, 0 "24 à 48", 0 "10 à 14" on both homes; offer uses U+202F; footer taglines OK. AI names remain on /approche/ and /services/ (out of scope, already known).
**Open:** owner: AI names on other pages; Léa: minor wording notes.

## 2026-11-29 — Re-review after owner's answers (Emma texts, delays, year-end offer)
**Direction:** "do recheck and verify all the details as well": read-only check of Emma's changed texts FR/EN, reply/audit delays across src + llms.txt, year-end offer wording, AI brand names in `dist/en`.
**Done:** Read logs and docs, grepped src and `public/llms.txt`, built the site, grepped `dist/en` and all JSON-LD blocks.
**Files:** none edited.
**Result:** Needs changes (minor). Texts and delays consistent; 0 AI brand names in `dist/en`; offer text matches `docs/year-end-offer.md`, not in JSON-LD. Issues: offer typography uses normal spaces (no U+00A0/U+202F before « : » and « % »); « 14 j » vs « 7 à 14 jours ouvrés » reads slightly contradictory; « Brittany »/« western France » remain; blog « Réponse sous 24 h ».
**Open:** Théo/Emma: nbsp in offer and wider site; owner: Brittany wording.

## 2026-11-29 — Review of English week 1 (home, contact, thank-you)
**Direction:** "do recheck and verify all the details as well": read-only review of `/en/`, `/en/contact/`, `/en/thank-you/`, English `ui.ts` values and the "## English" section of `llms.txt` against the French sources, with the built JSON-LD.
**Done:** Compared EN and FR line by line (pages, `services.ts`, `faq.ts`, component French defaults, `ui.ts`, `llms.txt`); built the site and read `dist/en/` (titles, descriptions, hreflang, canonicals, JSON-LD, outgoing links, French leftovers).
**Files:** none edited (read-only).
**Result:** Verdict Needs changes (minor). No false or added facts found. Open: header/footer links to French pages lack "(in French)"; "Independent" vs "Freelance" wording; pre-existing French audit-delay inconsistency (14 j / 10-14 / 7-14 days).
**Open:** Emma: wording fixes. Owner: audit delay, 24 h vs 24-48 h, local SEO card, Languages line, areaServed.
