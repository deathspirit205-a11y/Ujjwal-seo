/**
 * Which blog articles exist, per language.
 * French: drafts are never built. English: drafts are visible with
 * `npm run dev` (so the owner can read them), never in `npm run build`.
 * Keep the same rule in src/i18n/routes.ts (hreflang and language switcher).
 */
import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/routes';

export function getPosts(lang: Lang) {
  return lang === 'en'
    ? getCollection('blog-en', ({ data }) => import.meta.env.DEV || !data.draft)
    : getCollection('blog', ({ data }) => !data.draft);
}

export const slugOf = (post: { id: string }) => post.id.replace(/\.mdx?$/, '');
