# Marc's work log (`marc-reviewer`)

Fact-checks and reviews content. Newest entry first. Marc adds an entry at the end of every task.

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
