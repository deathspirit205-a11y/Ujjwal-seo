// Consent banner + Google Analytics 4. Nothing is requested from Google before the visitor accepts.
// Bundled to /_astro/ (no inline script), so the CSP keeps script-src free of 'unsafe-inline'.
import { CONSENT_MAX_AGE_MS, GA_COOKIE_SECONDS, GA_HOSTS, GA_ID } from '../config/analytics';

type Choice = 'granted' | 'denied';
type AnalyticsWindow = Window & { dataLayer?: unknown[] } & Record<string, unknown>;

const CHOICE_KEY = 'analytics-consent';
const FORM_KEY = 'contact-form-sent';
const DISABLE_KEY = `ga-disable-${GA_ID}`;
const w = window as unknown as AnalyticsWindow;
const banner = document.querySelector<HTMLElement>('[data-consent-banner]');

let choice = readChoice();
let started = false;
let opener: HTMLElement | null = null;

function readChoice(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CHOICE_KEY) ?? 'null');
    const age = Date.now() - Number(saved?.date);
    const valid = saved?.choice === 'granted' || saved?.choice === 'denied';
    return valid && age >= 0 && age < CONSENT_MAX_AGE_MS ? saved.choice : null;
  } catch {
    return null;
  }
}

function saveChoice(value: Choice) {
  try {
    localStorage.setItem(CHOICE_KEY, JSON.stringify({ choice: value, date: Date.now() }));
  } catch {
    // Storage blocked: the choice only lasts for this page.
  }
}

// gtag.js expects the real `arguments` object, not an array.
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (w.dataLayer ??= []).push(arguments);
}

function startAnalytics() {
  w[DISABLE_KEY] = false;
  if (started) return;
  started = true;

  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: GA_COOKIE_SECONDS,
    cookie_update: false,
  });

  if (!GA_HOSTS.includes(location.hostname)) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

function stopAnalytics() {
  w[DISABLE_KEY] = true;
  try {
    sessionStorage.removeItem(FORM_KEY);
  } catch {
    // Storage blocked: nothing to clear.
  }
  const domain = location.hostname.replace(/^www\./, '');
  document.cookie.split('; ').forEach((cookie) => {
    const name = cookie.split('=')[0];
    if (name !== '_ga' && !name.startsWith('_ga_')) return;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
  });
}

function track(name: string, params: Record<string, string>) {
  if (choice === 'granted') gtag('event', name, params);
}

// A lead is counted on the thank-you page, and only if the form was really sent in this tab.
function trackSentForm() {
  if (!document.querySelector('[data-lead-confirmed]')) return;
  try {
    if (!sessionStorage.getItem(FORM_KEY)) return;
    sessionStorage.removeItem(FORM_KEY);
  } catch {
    return;
  }
  track('generate_lead', { lead_source: 'contact_form', page_language: document.documentElement.lang });
}

function decide(value: Choice) {
  choice = value;
  saveChoice(value);
  if (value === 'granted') startAnalytics();
  else stopAnalytics();
  if (banner) banner.hidden = true;
  opener?.focus();
  opener = null;
}

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const answer = target.closest<HTMLElement>('[data-consent-choice]');
  if (answer) {
    decide(answer.dataset.consentChoice === 'granted' ? 'granted' : 'denied');
    return;
  }

  const settings = target.closest<HTMLElement>('[data-consent-open]');
  if (settings && banner) {
    opener = settings;
    banner.hidden = false;
    banner.focus();
    return;
  }

  const href = target.closest('a')?.getAttribute('href') ?? '';
  const method = href.startsWith('https://wa.me/')
    ? 'whatsapp'
    : href.startsWith('tel:')
      ? 'phone'
      : href.startsWith('mailto:')
        ? 'email'
        : null;
  if (method) track('contact_click', { method });
});

document.querySelector('form[name="contact"]')?.addEventListener('submit', () => {
  if (choice !== 'granted') return;
  try {
    sessionStorage.setItem(FORM_KEY, '1');
  } catch {
    // Storage blocked: this lead will not be counted.
  }
});

document.querySelectorAll<HTMLElement>('[data-consent-open]').forEach((el) => (el.hidden = false));

if (choice === 'granted') {
  startAnalytics();
  trackSentForm();
} else {
  // Also clears cookies left by an earlier consent that has expired.
  stopAnalytics();
  if (choice === null && banner) banner.hidden = false;
}
