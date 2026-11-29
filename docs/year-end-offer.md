# Year-end offer 2026 (owner: Théo)

Decided by the owner on 29 Nov 2026: "lets provide the year ending scheme as 50% off for those who contact before 2027 and this we will only keep until the end of december after we will rremove it so handover this to one agent and keep it. this can go also in french as well".

## Terms (owner's answers)
| Question | Answer |
|---|---|
| Discount | 50% off |
| Applies to | The **first service only** (the first quote). Monthly follow-up afterwards is at the normal price. |
| Who qualifies | **New clients only**. |
| Deadline | Anyone who **gets in touch by 31 December 2026** (message, call or booking), even if the work starts in January 2027. |
| Where | A thin **banner on every page**, French and English, linking to the contact page, plus one line on the contact pages. |
| Ends | Shown until **31 December 2026, 23:59 (Paris time)**, then removed. |

## Wording
- FR: « Offre de fin d'année : −50 % sur votre première prestation pour toute prise de contact avant le 31 décembre 2026. Réservé aux nouveaux clients. »
- EN: "Year-end offer: 50% off your first service when you get in touch by 31 December 2026. New clients only."
Don't add anything the owner didn't decide (no "limited places", no countdown pressure, no new prices).

## Removal plan
1. The banner only renders when the site is built on or before 31 Dec 2026 (Paris time).
2. A small external script also hides it after 31 Dec 2026, 23:59 Paris time, in case the site isn't rebuilt (no inline script: CSP `script-src 'self'`).
3. On 1 January 2027 a GitHub workflow opens an issue "Remove the year-end offer" so the code is deleted and the site rebuilt.
4. Théo removes the banner component, its strings, the script and the workflow, then logs it in `docs/agent-logs/theo.md`.

## Status
| Date | Step | Status |
|---|---|---|
| 29 Nov 2026 | Terms decided | Done |
| 29 Nov 2026 | Banner built (FR + EN), contact-page line, offer-reminder workflow | Done (not committed or deployed yet) |
| 1 Jan 2027 | Offer removed from the site | To do |

## Where it lives
`src/config/offer.ts` (single end date), `src/components/OfferBanner.astro`, `src/scripts/offer-expiry.ts`, key `offer.text` in `src/i18n/ui.ts`, `<OfferBanner>` in `BaseLayout.astro` and both contact pages, `noOffer` on the 404 and thank-you pages, `.github/workflows/offer-reminder.yml`. The banner is not shown on 404 and thank-you pages; legal pages show it. No Offer schema, no price changes.
