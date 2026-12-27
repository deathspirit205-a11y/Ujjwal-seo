// Google Analytics 4 settings. The measurement ID is public (visible in the page), not a secret.
export const GA_ID = 'G-LHJ2DZ51MP';

/** Analytics only loads on these hosts, so local work and Netlify previews are never counted. */
export const GA_HOSTS = ['ujjwal-seo.com', 'www.ujjwal-seo.com'];

/** Ask again after 6 months (CNIL good practice), whatever the answer was. */
export const CONSENT_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

/** Analytics cookies live 13 months at most and are not extended on each visit. */
export const GA_COOKIE_SECONDS = 395 * 24 * 60 * 60;
