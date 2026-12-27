/**
 * English text for the six services: same order, ids and facts as src/data/services.ts.
 * Used by /en/ (cards) and /en/services/ (full breakdown).
 * `slug` and link paths are the FRENCH paths: enLink() / localizeHref() swap in the
 * English page when it exists.
 */
import type { Service } from './services';

export interface ServiceEn extends Omit<Service, 'category' | 'deliverables'> {
  /** Anchor of the service on /en/services/ */
  anchor: string;
  category: string;
}

export const servicesEn: ServiceEn[] = [
  {
    id: 'audit-seo',
    anchor: 'seo-audit',
    title: 'Full SEO audit',
    slug: '/services/audit-seo/',
    category: 'Diagnosis & strategy',
    shortDescription: 'I go through your website: indexing, structure, content, and what your competitors are doing.',
    businessBenefit: 'Know what is holding back your visibility, and spend your budget first where it counts.',
    detail: {
      meaning: 'An SEO audit is a full health check of your website and of the competitors around it. It is not a raw list of errors exported from a tool. I look at the technical side, the content, your reputation and your visibility in AI assistants together, and turn what I find into business decisions.',
      problemsSolved: [
        'Your visits from Google are flat or falling, and you can’t explain why, even though you keep publishing.',
        'Your key pages (services, products) are indexed but don’t show on the first page of Google.',
        'You lost visibility after a redesign, a change of CMS or a move to a new domain.',
        'Competitors who are less established in your market show up, and you don’t.',
      ],
      whoNeedsIt: 'Business owners, marketing managers and technical teams who want to know exactly why their website doesn’t bring in enough enquiries, before paying for ongoing support or a redesign.',
      included: [
        'How Google crawls your site, which pages are really indexed in Google Search Console, and how your crawl budget is used.',
        'Your URL structure, how many clicks it takes to reach a page, and your internal links.',
        'Web performance (Core Web Vitals: LCP, INP, CLS) on mobile and desktop.',
        'The content of your key pages, including pages that compete with each other and pages that say too little.',
        'Your Schema.org markup (JSON-LD), and how easily AI assistants can pick out your information (GEO).',
        'A comparison with 3 to 5 direct competitors who rank for the searches you are targeting.',
      ],
      howPerformed: 'I crawl the whole site the way Googlebot does, then compare the result with your real data in Google Search Console. I check every problem by hand in the source code. Then I rank it by its real effect on your revenue and by how hard it is to fix.',
      toolsAndMethods: [
        'Google Search Console (index coverage, searches and real click-through rate)',
        'Screaming Frog SEO Spider (full crawl of the site structure and HTTP codes)',
        'PageSpeed Insights, Lighthouse & Chrome DevTools (LCP, INP, CLS and page rendering)',
        'Schema Markup Validator & Rich Results Test (checking the JSON-LD structured data)',
      ],
      expectedDeliverables: [
        'A summary document that both managers and developers can read.',
        'An action plan in 3 priority levels (P1 blocking, P2 high impact, P3 optimisation).',
        'A URL-by-URL inventory (redirects, tags, indexing status, pages to merge).',
        'A one-hour video call to go through the results and answer your questions.',
      ],
      successMetrics: [
        'Indexing errors fixed, and a higher share of your useful pages indexed.',
        'More impressions and better positions on the commercial searches you target, at 3 and 6 months.',
        'Clarity: your team knows exactly what to fix, and in which order.',
      ],
      commonMistakes: [
        'Relying only on an automatic online score, which is often superficial and knows nothing about your business.',
        'Fixing hundreds of small details (alt text on icons) while ignoring a major structural problem.',
        'Ordering an 80-page audit without planning the time or the help you need to apply it.',
      ],
      faqs: [
        {
          question: 'How long does a full SEO audit take?',
          answer: 'Allow 7 to 14 working days, followed by a detailed session to go through the results. Access to your Google Search Console helps, but it isn’t required.',
        },
        {
          question: 'Can you make the fixes yourself after the audit?',
          answer: 'Yes. Depending on your CMS and how your team works, I can either make the changes directly, or write the technical specifications for your developer and check the result once it is live.',
        },
      ],
      relatedLinks: [
        { label: 'Full guide: why have an SEO audit, and how to read it', href: '/blog/audit-seo-guide-complet/', type: 'blog' },
        { label: 'Technical SEO: put the foundations in order', href: '/services/seo-technique/', type: 'service' },
        { label: 'See an interactive sample of an audit deliverable', href: '/realisations/', type: 'method' },
      ],
      externalRef: {
        label: 'Google Search Central: SEO Starter Guide',
        url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
      },
    },
  },
  {
    id: 'seo-technique',
    anchor: 'technical-seo',
    title: 'Technical SEO',
    slug: '/services/seo-technique/',
    category: 'SEO fundamentals',
    shortDescription: 'The foundations of your website, like those of a house: crawling and indexing by Google, speed (Core Web Vitals) and Schema.org structured data.',
    businessBenefit: 'Google and AI crawlers can explore, understand and load your pages with nothing in the way.',
    detail: {
      meaning: 'Technical SEO covers all the work on your site’s structure and server that lets search engines (Googlebot, Bingbot) and AI crawlers explore, render and index your pages properly.',
      problemsSolved: [
        'Important pages marked “Discovered – currently not indexed” or “Crawled – currently not indexed”.',
        'Slow loading on mobile, which frustrates visitors and costs you enquiries or sales.',
        'Google wasting its crawl budget on filters, URL parameters or duplicate pages.',
        'Traffic that drops during a redesign because there was no careful 301 redirect plan.',
      ],
      whoNeedsIt: 'Online shops, brochure sites that have piled up technical problems over the years, businesses preparing a redesign, and any site with good content that struggles to rank because something in the structure holds it back.',
      included: [
        'Setting up and cleaning your robots.txt, XML sitemaps and HTTP headers.',
        'Canonical tags, chains of 301 redirects and 404/410 errors.',
        'Improving your Core Web Vitals: loading (LCP ≤ 2.5 s), responsiveness (INP ≤ 200 ms) and visual stability (CLS ≤ 0.1).',
        'Designing and installing JSON-LD structured data, with each item linked to the others through @id.',
        'Support with a migration or redesign: checks before launch and monitoring afterwards.',
      ],
      howPerformed: 'I look at how your server and your front-end code respond to search engine robots. I remove what blocks them, clean up useless URLs and organise the site so that each key page gets as many internal links as it deserves.',
      toolsAndMethods: [
        'Indexing report and crawl stats in Google Search Console',
        'Chrome User Experience Report (CrUX) & PageSpeed Insights',
        'Screaming Frog & analysis of server logs and headers',
        'Schema.org specifications and JSON-LD validators',
      ],
      expectedDeliverables: [
        'Precise technical specifications your team can act on (or direct work on the code or CMS).',
        'A full 301 redirect plan for a redesign or a URL clean-up.',
        'Custom JSON-LD scripts, ready to add (Organization, ProfessionalService, Service, Article, FAQPage).',
        'A check-up report after launch, confirming that the problems are solved.',
      ],
      successMetrics: [
        'Far fewer pages excluded by mistake in Search Console.',
        'Core Web Vitals in the green on mobile and desktop.',
        'New pages indexed quickly, and stable positions after a redesign.',
      ],
      commonMistakes: [
        'Launching a new design without mapping the old URLs to the new ones: you lose your SEO history straight away.',
        'Piling up plugins or heavy third-party scripts that slow down the response on mobile (INP).',
        'Blocking CSS or JS files in robots.txt by mistake, when the page needs them to display.',
      ],
      faqs: [
        {
          question: 'Is technical SEO enough on its own to be first on Google?',
          answer: 'No. It is necessary, but not sufficient. It removes the obstacles so your pages can compete on equal terms. After that, useful content and the authority of your domain make the difference.',
        },
        {
          question: 'Which CMS and technologies do you work with?',
          answer: 'I work with WordPress, Shopify, Wix and Astro. I adapt my recommendations to what your platform allows.',
        },
      ],
      relatedLinks: [
        { label: 'Understand and improve your Core Web Vitals', href: '/blog/core-web-vitals-2026/', type: 'blog' },
        { label: 'Internal linking: the underrated strategy', href: '/blog/maillage-interne-strategie-seo/', type: 'blog' },
        { label: 'Full SEO audit: find out where your site stands', href: '/services/audit-seo/', type: 'service' },
      ],
      externalRef: {
        label: 'web.dev (Google): Web Vitals',
        url: 'https://web.dev/articles/vitals',
      },
    },
  },
  {
    id: 'seo-contenu',
    anchor: 'content-seo',
    title: 'Content & semantic SEO',
    slug: '/services/seo-contenu/',
    category: 'SEO fundamentals',
    shortDescription: 'What your clients search for, the outline of your pages, clear text and links between your pages (internal linking).',
    businessBenefit: 'Attract people who are looking for exactly what you offer, and win them over with useful pages.',
    detail: {
      meaning: 'Content SEO means organising and writing your website around the way your future clients really describe what they need, from a simple search when they are ready to buy to a detailed question put to an AI assistant.',
      problemsSolved: [
        'Visitors who come for information but never get in touch.',
        'Several of your pages competing for the same keyword (keyword cannibalisation).',
        'Service pages that are too short or too general to show how well you know your subject.',
        'Blog articles that stand alone and pass nothing on to your commercial pages.',
      ],
      whoNeedsIt: 'B2B and B2C businesses that are better at their job than their website suggests, and that want pages able to make their case day and night.',
      included: [
        'In-depth keyword research, sorted by intent (looking for information, ready to buy, local).',
        'The content plan of the site (main pages, sub-pages and supporting articles).',
        'Detailed SEO briefs (H1–H3 structure, topics to cover, questions people ask, sources).',
        'Rewriting and improving your title tags, meta descriptions, introductions and existing content.',
        'Internal links between your pages, with natural link text that says where it leads.',
      ],
      howPerformed: 'I study the pages that rank first for your key searches, along with your Search Console data, to find the topics you don’t cover yet (“content gaps”). Each piece of content is built to give a direct, documented answer that is better than the generic ones.',
      toolsAndMethods: [
        'Analysis of Google results pages and what people really want (People Also Ask, related topics)',
        'Google Search Console (promising searches where you rank between 5 and 20)',
        'Topic clusters, with links inside each group and between groups where useful',
        'Writing that shows experience and expertise (E-E-A-T), with answers that are easy to quote for GEO',
      ],
      expectedDeliverables: [
        'A full table of keywords, intents and target URLs, with no duplicates and no pages competing with each other.',
        'A publishing plan, ordered by expected return on investment.',
        'Complete writing briefs, or improved text that is ready to add.',
        'An internal linking plan that connects your advice articles to the pages that bring enquiries.',
      ],
      successMetrics: [
        'A higher click-through rate (CTR) in search results, thanks to better title tags and descriptions.',
        'More relevant keywords in the top 10 and the top 3.',
        'Visitors from search who stay longer and get in touch more often.',
      ],
      commonMistakes: [
        'Publishing AI-generated text in bulk, with no expert review and nothing original in it.',
        'Repeating an exact keyword in every paragraph until the text is hard to read.',
        'Creating ten small, almost identical pages instead of one complete, well-organised page.',
      ],
      faqs: [
        {
          question: 'Do you write the text yourself, or do you support our team?',
          answer: 'Both are possible. I can write or rewrite your key pages myself, or give your team precise briefs and do the final SEO review.',
        },
        {
          question: 'Do I need a blog for my SEO to work?',
          answer: 'Not always. The first priority is the quality and depth of your service or category pages. A blog comes next: it answers the questions people ask before they buy, and it strengthens your commercial pages.',
        },
      ],
      relatedLinks: [
        { label: 'Practical guide: writing your title tags and meta descriptions', href: '/blog/balises-title-meta-description-guide/', type: 'blog' },
        { label: 'Internal linking: organise your links for SEO', href: '/blog/maillage-interne-strategie-seo/', type: 'blog' },
        { label: 'GEO: make your content easy for AI assistants to cite', href: '/services/geo/', type: 'service' },
      ],
      externalRef: {
        label: 'Google Search Central: Creating helpful, reliable, people-first content',
        url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
      },
    },
  },
  {
    id: 'seo-local',
    anchor: 'local-seo',
    title: 'Local SEO',
    slug: '/services/seo-local/',
    category: 'Local presence',
    shortDescription: 'Your visibility on Google Maps (the “local pack”), your Google Business Profile and pages for the area you serve.',
    businessBenefit: 'Be visible when someone near you searches for your service.',
    detail: {
      meaning: 'Local SEO helps your business appear in three places at once: the Google Maps local pack (the 3 businesses shown with the map), the normal results for searches in your area, and the local recommendations of AI assistants.',
      problemsSolved: [
        'Your business can’t be found on Google Maps, even though you are based in the area or work there every day.',
        'Less qualified competitors get most of the local calls because their profile is better filled in.',
        'Different versions of your name, address or phone number are scattered across business directories.',
        'Your website doesn’t say clearly which towns or areas you serve.',
      ],
      whoNeedsIt: 'Small and medium-sized businesses, consultancies, professional practices, tradespeople, shops and B2B service companies that find some or all of their clients in a specific area.',
      included: [
        'A review and full optimisation of your Google Business Profile (main and secondary categories, services, attributes, description, photos).',
        'The same name, address and phone number (NAP) everywhere, with listings in selected local and trade directories that are legitimate.',
        'Local pages that are useful, documented and specific to each area, created or rewritten (no copy-and-paste doorway pages).',
        'A simple method, within Google’s rules, for collecting client reviews and replying to them.',
        'Schema.org LocalBusiness / ProfessionalService markup with a precise areaServed.',
      ],
      howPerformed: 'I look at who appears in the local pack in your area, and I check that your Google Business Profile and your website say the same thing. Then I build genuine local signals: your real ties to the local economy, local references, and links between your local pages.',
      toolsAndMethods: [
        'Google Business Profile & tracking of local actions (calls, directions, clicks)',
        'Google Search Console (searches filtered by town and area)',
        'Check of your listings for consistency (in France: PagesJaunes, the chamber of commerce, trade directories, France Num)',
        'Schema.org markup linked to the Wikidata entries of the towns you serve',
      ],
      expectedDeliverables: [
        'A fully optimised and secured Google Business Profile.',
        'An in-house guide to collecting client reviews and replying to them.',
        'Local pages written for you and linked to your service pages.',
        'A monthly table of local impressions, calls and requests for directions.',
      ],
      successMetrics: [
        'Better visibility on “trade + town” searches (for example, “plumber Rennes”).',
        'A measurable rise in phone calls, clicks to your site and local enquiries.',
        'A stronger online reputation over time, built on regular, genuine client reviews.',
      ],
      commonMistakes: [
        'Producing dozens of copy-and-paste “town” pages where only the name changes (Google penalises this).',
        'Stuffing the name of your Google Business Profile with keywords (a high risk of having the profile suspended).',
        'Leaving your profile inactive, with no replies to reviews, for months.',
      ],
      faqs: [
        {
          question: 'I don’t have premises open to the public. Can I still do local SEO?',
          answer: 'Yes, if you meet your clients in person, for example at their home. Google Business Profile lets you list a service area without showing an address. A business that only works online can\'t have a profile.',
        },
        {
          question: 'Do I need a page for every town around my business?',
          answer: 'Only for the places where you really work and where you have something specific to say. 5 to 7 solid, documented local pages are better than 50 empty ones.',
        },
      ],
      // The French page links to regional pages here (not linked in English: owner decisions 3 and 22).
      relatedLinks: [
        { label: 'Guide: how to appear on Google Maps', href: '/comment-apparaitre-sur-google-maps/', type: 'local' },
        { label: 'Full SEO audit: find out where your site stands', href: '/services/audit-seo/', type: 'service' },
      ],
      externalRef: {
        label: 'Google Business Profile Help: Improve your local ranking on Google',
        url: 'https://support.google.com/business/answer/7091?hl=en',
      },
    },
  },
  {
    id: 'strategie-seo',
    anchor: 'seo-strategy',
    title: 'SEO strategy & ongoing support',
    slug: '/services/strategie-seo/',
    category: 'Diagnosis & strategy',
    shortDescription: 'A follow-up every month, a roadmap every quarter and regular work, so your visits from Google keep growing over time.',
    businessBenefit: 'An SEO consultant at your side who turns the plan into concrete actions every month. You know what has been done each month.',
    detail: {
      meaning: 'This service means looking after your visibility in search over time. Once the diagnosis is done, I work with you month after month: I make the technical improvements, produce the key content, build the authority of your domain and adjust according to the real results.',
      problemsSolved: [
        'You have an SEO audit, but nobody in-house has the time or the skills to apply it.',
        'You do a bit of SEO here and there, and nothing builds up.',
        'You can’t decide between technical work, new content and building your reputation.',
        'You can’t see clearly what your marketing efforts bring back.',
      ],
      whoNeedsIt: 'Small and medium-sized businesses that want search (Google and AI assistants) to become a predictable, profitable source of clients, with a senior consultant at their side and without the weight of a big agency.',
      included: [
        'A quarterly roadmap that follows your business priorities and your seasons.',
        'Hands-on work every month (page optimisation, new or improved pages, internal links).',
        'Building your authority the honest way (partners, trade listings, reference content that others want to link to).',
        'Monthly tracking of the figures that matter (impressions, relevant clicks, key positions, enquiries).',
        'Regular catch-ups directly with me, and quick support throughout the month.',
      ],
      howPerformed: 'Every quarter, we set precise, realistic goals. Every month, I do the priority work we agreed, check the effect of earlier work in Search Console and give you a clear review: what was done, what is improving, and what comes next month.',
      toolsAndMethods: [
        'My A.R.C. method (technical Accessibility, Relevance & entities, Citations & authority)',
        'Continuous tracking in Google Search Console & Analytics',
        'A priority matrix: business impact against the effort needed',
        'Keeping up with Google’s algorithm updates and changes in AI-assisted search',
      ],
      expectedDeliverables: [
        'A shared SEO & GEO roadmap, always kept up to date.',
        'Concrete work every month (improved pages, briefs, technical fixes, markup).',
        'A short monthly report on relevant traffic and business opportunities.',
        'A monthly phone or video call to look at the results and decide what to do next.',
      ],
      successMetrics: [
        'Steady growth in visits from people who didn’t search for your name, on the pages that matter most to your business.',
        'More enquiries, and better ones (forms, calls, quote requests).',
        'Positions that hold up over time when Google’s algorithm changes.',
      ],
      commonMistakes: [
        'Stopping all SEO work after two months, just as the effects start to add up.',
        'Paying a provider who sends an automatic report every month but never changes a single page.',
        'Buying cheap packs of artificial links that expose your domain to a lasting penalty.',
      ],
      faqs: [
        {
          question: 'Do you require a 12- or 24-month commitment?',
          answer: 'No. SEO usually needs 3 to 6 months to show its first effects, but I prefer clear quarterly cycles. You stay because the work is good, not because a contract locks you in.',
        },
        {
          question: 'How is this different from working with an SEO agency?',
          answer: 'You work directly with the consultant who does the analysis and the improvements. There is no salesperson in between, and your project isn’t handed over to a junior.',
        },
      ],
      relatedLinks: [
        { label: 'SEO consultant or SEO agency: how to choose', href: '/blog/consultant-seo-vs-agence-comment-choisir/', type: 'blog' },
        { label: 'See how I work, in 8 steps', href: '/approche/', type: 'method' },
        { label: 'SEO audit: the starting point of a solid strategy', href: '/services/audit-seo/', type: 'service' },
      ],
    },
  },
  {
    id: 'geo',
    anchor: 'geo',
    title: 'GEO — visibility in AI-assisted search',
    slug: '/services/geo/',
    category: 'GEO & AI assistants',
    shortDescription: 'I make your content and the information about your business clear for AI assistants, so they can understand you and cite you.',
    businessBenefit: 'Help future clients find you when they put their questions to an AI assistant, with accurate information about your business.',
    detail: {
      meaning: 'GEO (Generative Engine Optimization) means making your website and the information about your business easy for AI assistants to find, understand and cite. For Google, it is still SEO: we start from the same basics, with real care for clarity.',
      problemsSolved: [
        'Your business doesn’t come up when a client asks an AI assistant for advice.',
        'An AI assistant gives wrong or outdated information about your services.',
        'Your pages are too vague: a client, or an AI, can’t find a precise answer on them.',
        'Your name, address or activity isn’t the same from one website to the next.',
      ],
      whoNeedsIt: 'Small and medium-sized businesses and professional practices whose clients compare providers by putting detailed questions to an AI assistant. If your site isn’t easy to find on Google yet, start with SEO instead.',
      included: [
        'A test of the answers AI assistants give to a series of questions about your trade and your area.',
        'Complete structured data: invisible code that describes your business, the person who runs it and your services. Useful for SEO, not required for Google’s AI answers.',
        'An llms.txt file, which sums up what you offer for the AI tools that read it. Google doesn’t use it for its search.',
        'Your key pages reorganised: clear definitions, facts with their source, comparison tables and frequently asked questions.',
        'The same information about you elsewhere on the web: professional profiles and serious directories.',
      ],
      howPerformed: 'I start with the basics of SEO. I check that Google, Bing and the search robots of AI assistants can read your pages. Then I make your text and your structured data clearer, so that they say the same thing everywhere.',
      toolsAndMethods: [
        'Questions put by hand to several AI assistants, with a record of the answers and sources',
        'Schema.org structured data linked to your official profiles, and to Wikidata when an entry exists',
        'A check of your robots.txt file, which tells AI robots where they can go, and your llms.txt file',
        'Rewriting around direct answers and evidence your clients can check',
      ],
      expectedDeliverables: [
        'A review of what AI assistants understand and say about your business.',
        'Your structured data and your llms.txt file, installed on your website.',
        'Rewriting recommendations applied to your most important pages.',
        'A plan to get you talked about elsewhere, honestly: profiles, directories, mentions you have earned.',
      ],
      successMetrics: [
        'Structured data with no errors in the Schema.org testing tools.',
        'More accurate answers when an AI assistant describes your business and your services.',
        'How visits from AI assistants change, when they can be identified, and how long, precise searches change.',
      ],
      commonMistakes: [
        'Believing a citation can be guaranteed: the answers change with the question, the moment and the person.',
        'Forgetting the basics of SEO: a page that search engines can’t read is unlikely to be used as a source.',
        'Blocking every AI robot in the robots.txt file, then wondering why you are never cited.',
      ],
      faqs: [
        {
          question: 'Can you guarantee that AI assistants will recommend my business?',
          answer: 'No, and nobody can seriously promise it. The answers change with the question and the person asking. I can find what is getting in the way and make your information clear and accurate. The final choice is up to the tool.',
        },
        {
          question: 'Do I have to choose between SEO and GEO?',
          answer: 'No. Both start from the same work: a site that is easy to read, useful pages and accurate information. If you are not sure, start with SEO: it helps your GEO too.',
        },
      ],
      relatedLinks: [
        { label: 'GEO guide for small businesses', href: '/blog/guide-geo-petite-entreprise/', type: 'blog' },
        { label: 'SEO vs GEO: what is the difference?', href: '/blog/seo-vs-geo/', type: 'blog' },
        { label: 'Content SEO: pages that answer your clients', href: '/services/seo-contenu/', type: 'service' },
        { label: 'See what I have set up on ujjwal-seo.com', href: '/realisations/', type: 'method' },
      ],
      externalRef: {
        label: 'Google: optimising your website for AI features in Search',
        url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
      },
    },
  },
];
