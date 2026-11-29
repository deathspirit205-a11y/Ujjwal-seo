// Runtime gate for the year-end offer: hides it once data-offer-end has passed,
// even if the site has not been rebuilt. Bundled to /_astro/ (no inline script).
document.querySelectorAll<HTMLElement>('[data-offer-end]').forEach((el) => {
  const end = Date.parse(el.dataset.offerEnd ?? '');
  if (!Number.isNaN(end) && Date.now() > end) el.hidden = true;
});
