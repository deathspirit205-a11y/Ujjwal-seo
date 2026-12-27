/**
 * English text of the sample audit deliverable (AuditPreviewCard).
 * Same illustrative rows and scores as the French card.
 * Used by /en/services/seo-audit/ and /en/work/. Strings are HTML: write & as &amp;.
 */
import type { AuditPreviewCopy } from '../components/AuditPreviewCard.astro';

export const auditPreviewEn: AuditPreviewCopy = {
  docTitle: 'Deliverable — SEO / GEO roadmap &amp; diagnosis (sample structure)',
  tabsAria: 'Preview of the tabs in the audit deliverable',
  tabs: ['1. Prioritised action plan', '2. Diagnosis &amp; scores', '3. Entity graph (GEO)'],
  columns: ['Priority', 'Work identified', 'Impact', 'Effort', 'Who'],
  rows: [
    {
      level: 'p1',
      priority: 'P1 · Urgent',
      title: 'Remove useless pages from the index &amp; fix the canonical tags',
      detail: '14 duplicate URLs competing with each other on the service pages',
      impactLevel: 'high',
      impact: 'High',
      effort: 'Low (2 h)',
      owner: 'Consultant / Dev',
    },
    {
      level: 'p1',
      priority: 'P1 · Urgent',
      title: 'Rework the title tags, H1s and intent of 6 main pages',
      detail: 'Matched directly to local and B2B commercial searches',
      impactLevel: 'high',
      impact: 'High',
      effort: 'Medium',
      owner: 'Ujjwal SEO',
    },
    {
      level: 'p2',
      priority: 'P2 · Important',
      title: 'Install the JSON-LD graph (ProfessionalService, Service, FAQPage)',
      detail: 'Linked by <code>@id</code>, with Wikidata references to make clear who and where you mean',
      impactLevel: 'med',
      impact: 'Medium to high',
      effort: 'Low',
      owner: 'Ujjwal SEO',
    },
    {
      level: 'p3',
      priority: 'P3 · Growth',
      title: 'Create a group of articles that answer buyers’ questions',
      detail: 'Internal links to the sales pages, with descriptive link text',
      impactLevel: 'high',
      impact: 'High',
      effort: 'Ongoing',
      owner: 'Shared',
    },
  ],
  caption:
    'Each recommendation tells you <strong>what to change</strong>, <strong>on which exact URL</strong>, and <strong>why it matters</strong> for your revenue.',
  cards: [
    {
      label: 'Crawling &amp; indexing',
      tone: 'warn',
      status: 'Blocking issues',
      percent: 64,
      items: [
        '✓ Valid XML sitemap and robots.txt',
        '⚠ Orphan pages with no internal links pointing to them',
        '✕ Chains of internal redirects (HTTP 200 meta refresh)',
      ],
    },
    {
      label: 'Content relevance',
      tone: 'ok',
      status: 'Quick potential',
      percent: 78,
      items: [
        '✓ Commercial intent clearly identified',
        '⚠ 2 similar pages competing with each other',
        '✓ Long-tail opportunities with little competition',
      ],
    },
    {
      label: 'AI readability &amp; entities (GEO)',
      tone: 'accent',
      status: 'To be structured',
      percent: 85,
      items: [
        '✓ Organisation linked to its founder (<code>@id</code>)',
        '✓ Clear answers to clients’ real questions',
        '✓ <code>/llms.txt</code> file and clearly stated service areas',
      ],
    },
  ],
  code: `{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://your-business.com/#organization",
  "name": "Your Business",
  "founder": { "@id": "https://your-business.com/about/#person" },
  "areaServed": [
    { "@type": "City", "name": "Rennes", "sameAs": "https://www.wikidata.org/wiki/Q647" },
    { "@type": "Country", "name": "France" }
  ],
  "hasOfferCatalog": { "@type": "OfferCatalog", "name": "B2B & Local Services" }
}`,
  explainTitle: 'Why this code matters',
  explainText:
    'This code describes your business, your services and your areas in a clear format, linked by identifiers (<code>@id</code> and Wikidata). It is useful for SEO. Google says it isn’t required for its AI answers.',
};
