/**
 * FAQ data — used on homepage and individual service pages.
 * Answers are genuine and nuanced (see spec §9 and §24).
 */

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  /** Pages where this FAQ item appears */
  pages?: string[];
}

export const faqGeneral: FAQItem[] = [
  {
    id: 'combien-coute-seo',
    question: 'Combien coûte un accompagnement SEO ?',
    answer:
      "Le prix dépend de ce qu'il y a à faire, de la concurrence dans votre secteur et de vos objectifs. Un accompagnement mensuel peut aller de quelques centaines à plusieurs milliers d'euros. Le premier échange est gratuit : on regarde votre situation ensemble, avant tout engagement.",
    pages: ['home', 'accompagnement-seo'],
  },
  {
    id: 'combien-de-temps-resultats',
    question: 'Combien de temps faut-il pour voir des résultats ?',
    answer:
      "Le SEO prend du temps, c'est un travail à moyen et long terme. Les premières améliorations peuvent apparaître en 3 à 6 mois. Des résultats solides et durables demandent en général 6 à 12 mois de travail régulier. Tout dépend de l'état actuel de votre site et de la concurrence.",
    pages: ['home', 'accompagnement-seo'],
  },
  {
    id: 'seo-petites-entreprises',
    question: 'Le SEO convient-il aux petites entreprises ?',
    answer:
      "Oui. Le SEO local convient très bien aux TPE, aux artisans et aux commerçants. En visant votre zone et votre métier, vous pouvez vous faire une place face à de plus grosses entreprises, sans gros budget publicitaire.",
    pages: ['home', 'seo-local'],
  },
  {
    id: 'difference-seo-local',
    question: 'Quelle différence entre SEO local et SEO classique ?',
    answer:
      "Le SEO local sert à apparaître quand quelqu'un cherche un service près de chez lui (« plombier Rennes », « restaurant centre-ville »). Il comprend votre fiche Google Business Profile, des informations identiques partout en ligne et des contenus pensés pour votre ville.",
    pages: ['home', 'seo-local'],
  },
  {
    id: 'pourquoi-audit-seo',
    question: 'Pourquoi réaliser un audit SEO ?',
    answer:
      "Un audit montre ce qui freine votre visibilité : erreurs techniques, pages mal indexées, contenus peu adaptés, liens internes insuffisants. Sans diagnostic, on avance à l'aveugle. L'audit est le point de départ de tout le travail.",
    pages: ['home', 'audit-seo'],
  },
  {
    id: 'plateformes',
    question: 'Sur quelles plateformes travaillez-vous ?',
    answer:
      'Je travaille sur Astro, WordPress, Shopify et Wix. Que votre site soit une vitrine, une boutique en ligne ou un site sur mesure, j\'adapte le travail à votre plateforme.',
    pages: ['home'],
  },
];
