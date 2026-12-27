/**
 * JSON-LD for the English service pages: a WebPage (en-GB) about a Service.
 * The provider is the existing #organization entity. The Service @id uses the
 * English URL, so it never gives a second name to a French node.
 */
import { SITE_URL } from '../utils/seo';

export const areaServedEn = [
  { '@type': 'City', name: 'Rennes' },
  { '@type': 'Country', name: 'France' },
  { '@type': 'Place', name: 'Worldwide' },
];

/**
 * One name per Service @id, shared by the detail page and the /en/services/
 * ItemList so the two never describe the same entity differently.
 */
export const serviceNamesEn: Record<string, string> = {
  '/en/services/seo-audit/': 'SEO audit',
  '/en/services/technical-seo/': 'Technical SEO',
  '/en/services/content-seo/': 'Content & semantic SEO',
  '/en/services/local-seo/': 'Local SEO',
  '/en/services/seo-strategy/': 'SEO strategy & ongoing support',
  '/en/services/geo/': 'GEO — Generative Engine Optimization',
};

interface Input {
  path: string;
  title: string;
  description: string;
  serviceDescription: string;
}

export function servicePageSchema({ path, title, description, serviceDescription }: Input) {
  const url = `${SITE_URL}${path}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${url}#service` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: serviceNamesEn[path],
      description: serviceDescription,
      url,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: areaServedEn,
    },
  ];
}
