/**
 * Year-end offer 2026 — see docs/year-end-offer.md (owner: Théo).
 * REMOVAL (1 Jan 2027): delete this file, OfferBanner.astro, src/scripts/offer-expiry.ts,
 * the `offer.*` keys in src/i18n/ui.ts, the <OfferBanner> uses, the `noOffer` prop,
 * and .github/workflows/offer-reminder.yml.
 */

/** The ONE end date: 31 Dec 2026, 23:59 Paris time (CET, UTC+01:00). */
export const OFFER_END = '2026-12-31T23:59:59+01:00';

/** Build-time gate: true when this build runs on or before the end date. */
export const isOfferActive = (): boolean => Date.now() <= Date.parse(OFFER_END);
