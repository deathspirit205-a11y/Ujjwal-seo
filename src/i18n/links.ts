/**
 * Links from English pages. `frPath` is always the French path: the link goes to
 * the English page when it exists, otherwise to the French page, marked
 * "(in French)" with hreflang="fr". Nothing to edit when a page gets translated.
 */
import { localizeHref } from './routes';
import { t } from './ui';

export interface PageLink {
  label: string;
  href: string;
  hreflang?: 'fr';
}

export function enLink(frPath: string, label: string): PageLink {
  const href = localizeHref(frPath, 'en');
  return href.startsWith('/en/')
    ? { label, href }
    : { label: `${label}${t('en', 'common.inFrench')}`, href, hreflang: 'fr' };
}
