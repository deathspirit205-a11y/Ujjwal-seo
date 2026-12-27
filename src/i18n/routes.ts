/**
 * FR <-> EN page map: the single source for the language switcher,
 * hreflang alternates and localised nav links.
 *
 * French URLs never change; English pages live under /en/ with English slugs.
 * Paths always start and end with "/".
 *
 * A pair is only "live" when the English page file really exists in
 * src/pages/en/ (checked at build time below). So a map entry can never make
 * hreflang or the switcher point to a page that has not been built yet.
 *
 * Blog: nothing to maintain. /blog/ <-> /en/blog/ and the article pairs come
 * from `translationOf` in src/content/blog-en/.
 *
 * ──────────────────────────────────────────────────────────────────────────
 * EMMA: to add an English page, (1) create the file in src/pages/en/ and
 * (2) add ONE line to ROUTES below. Nothing else needs touching.
 * Set `hreflang: false` for noindex pages (thank-you, 404): they get a
 * switcher link but no hreflang.
 * Zone / local pages are NOT translated (owner decision): do not add them.
 * ──────────────────────────────────────────────────────────────────────────
 */

export type Lang = 'fr' | 'en';

export interface RoutePair {
  fr: string;
  en: string;
  /** false for noindex pages: switcher only, no hreflang */
  hreflang?: boolean;
}

export const ROUTES: RoutePair[] = [
  { fr: '/', en: '/en/' },
  { fr: '/contact/', en: '/en/contact/' },
  { fr: '/merci/', en: '/en/thank-you/', hreflang: false },
  { fr: '/services/', en: '/en/services/' },
  { fr: '/services/audit-seo/', en: '/en/services/seo-audit/' },
  { fr: '/services/seo-technique/', en: '/en/services/technical-seo/' },
  { fr: '/services/seo-contenu/', en: '/en/services/content-seo/' },
  { fr: '/services/seo-local/', en: '/en/services/local-seo/' },
  { fr: '/services/strategie-seo/', en: '/en/services/seo-strategy/' },
  { fr: '/services/geo/', en: '/en/services/geo/' },
  { fr: '/reserver-un-appel/', en: '/en/book-a-call/' },
  { fr: '/a-propos/', en: '/en/about/' },
  { fr: '/approche/', en: '/en/approach/' },
  { fr: '/realisations/', en: '/en/work/' },
  // EMMA: add new pairs here, e.g. { fr: '/some-page/', en: '/en/some-page/' },
];

// Blog frontmatter, read directly from the files: these functions are
// synchronous, so they can't use getCollection().
type BlogFrontmatter = { draft?: boolean; translationOf?: string };

function blogArticles(files: Record<string, unknown>) {
  return Object.entries(files).map(([file, data]) => ({
    slug: file.replace(/^\/src\/content\/blog(-en)?\//, '').replace(/\.mdx?$/, ''),
    ...(data as BlogFrontmatter),
  }));
}

const frenchArticles = new Set(
  blogArticles(
    import.meta.glob('/src/content/blog/**/*.{md,mdx}', { eager: true, import: 'frontmatter' }),
  )
    .filter((a) => !a.draft)
    .map((a) => a.slug),
);

// Same draft rule as getPosts('en') in src/utils/blog.ts.
const englishArticles = blogArticles(
  import.meta.glob('/src/content/blog-en/**/*.{md,mdx}', { eager: true, import: 'frontmatter' }),
).filter((a) => import.meta.env.DEV || !a.draft);

if (englishArticles.length > 0) {
  ROUTES.push({ fr: '/blog/', en: '/en/blog/' });
  for (const { slug, translationOf } of englishArticles) {
    if (translationOf && frenchArticles.has(translationOf)) {
      ROUTES.push({ fr: `/blog/${translationOf}/`, en: `/en/blog/${slug}/` });
    }
  }
}

// Built English routes, derived from the files in src/pages/en/
// (index.astro -> /en/, contact.astro -> /en/contact/, nested/index.astro -> /en/nested/).
const builtEnglish = new Set<string>(
  Object.keys(import.meta.glob('/src/pages/en/**/*.astro')).map((file) => {
    const route = file
      .replace('/src/pages', '')
      .replace(/\.astro$/, '')
      .replace(/\/index$/, '');
    return `${route}/`.replace(/\/{2,}/g, '/');
  }),
);
// The blog pages come from dynamic routes: add the ones that are really generated.
ROUTES.filter((r) => r.en.startsWith('/en/blog/')).forEach((r) => builtEnglish.add(r.en));

function normalise(path: string): string {
  const p = path.split(/[?#]/)[0];
  const withSlash = p.startsWith('/') ? p : `/${p}`;
  return withSlash.endsWith('/') ? withSlash : `${withSlash}/`;
}

export function getLang(path: string): Lang {
  const p = normalise(path);
  return p === '/en/' || p.startsWith('/en/') ? 'en' : 'fr';
}

function findPair(path: string): RoutePair | undefined {
  const p = normalise(path);
  return ROUTES.find((r) => r.fr === p || r.en === p);
}

/** True when the pair exists in the map AND the English page is built. */
export function hasAlternate(path: string): boolean {
  const pair = findPair(path);
  return !!pair && builtEnglish.has(pair.en);
}

/** Path of the same page in `lang`, or null when there is no (built) pair. */
export function getAlternate(path: string, lang: Lang): string | null {
  const pair = findPair(path);
  if (!pair || !builtEnglish.has(pair.en)) return null;
  return pair[lang];
}

/** True when hreflang alternates may be emitted for this path. */
export function hasHreflang(path: string): boolean {
  const pair = findPair(path);
  return !!pair && pair.hreflang !== false && builtEnglish.has(pair.en);
}

/** Language switcher target: the paired page, else the other language's home. */
export function getSwitchTarget(path: string): { lang: Lang; href: string } {
  const current = getLang(path);
  const target: Lang = current === 'fr' ? 'en' : 'fr';
  return {
    lang: target,
    href: getAlternate(path, target) ?? (target === 'en' ? '/en/' : '/'),
  };
}

/**
 * Link to use inside a page of language `lang` for the French path `frPath`:
 * the English page when it exists, otherwise the French page.
 */
export function localizeHref(frPath: string, lang: Lang): string {
  if (lang === 'fr') return frPath;
  return getAlternate(frPath, 'en') ?? frPath;
}
