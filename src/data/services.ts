/**
 * Services data — structured to eliminate duplication between Homepage and /services/ Hub.
 *
 * - Homepage uses: title, slug, category, homeSummary, businessBenefit.
 * - /services/ Hub uses: the full 12-dimension specification (meaning, problemsSolved,
 *   whoNeedsIt, included, howPerformed, toolsAndMethods, deliverables, successMetrics,
 *   commonMistakes, faqs, relatedLinks).
 */

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceRelatedLink {
  label: string;
  href: string;
  type: 'service' | 'blog' | 'method' | 'local';
}

export interface Service {
  id: 'audit-seo' | 'seo-technique' | 'seo-contenu' | 'seo-local' | 'strategie-seo' | 'geo';
  title: string;
  slug: string;
  category: 'Diagnostic & Stratégie' | 'SEO Fondamental' | 'Ancrage Local' | 'GEO & Moteurs IA';
  /** Concise 1-sentence summary for Homepage cards */
  shortDescription: string;
  /** Main business benefit displayed on Homepage cards */
  businessBenefit: string;
  /** Short deliverable tags */
  deliverables: string[];
  /** Detailed 12-point breakdown for the /services/ comprehensive hub */
  detail: {
    meaning: string;
    problemsSolved: string[];
    whoNeedsIt: string;
    included: string[];
    howPerformed: string;
    toolsAndMethods: string[];
    expectedDeliverables: string[];
    successMetrics: string[];
    commonMistakes: string[];
    faqs: ServiceFAQ[];
    relatedLinks: ServiceRelatedLink[];
    externalRef?: { label: string; url: string };
  };
}

export const services: Service[] = [
  {
    id: 'audit-seo',
    title: 'Audit SEO complet',
    slug: '/services/audit-seo/',
    category: 'Diagnostic & Stratégie',
    shortDescription: 'Je passe votre site en revue : indexation, structure, contenus, et ce que font vos concurrents.',
    businessBenefit: "Savoir ce qui freine votre visibilité, et mettre votre budget d'abord là où ça compte.",
    deliverables: ['Diagnostic technique & sémantique', 'Benchmark concurrentiel', 'Plan d\'action priorisé (P1/P2/P3)'],
    detail: {
      meaning: 'L\'audit SEO est l\'examen clinique complet de votre site web et de son environnement concurrentiel. Plutôt qu\'une liste brute d\'erreurs exportée d\'un logiciel automatisé, il s\'agit d\'un diagnostic croisé (technique, éditorial, popularité et visibilité IA) traduit en décisions commerciales.',
      problemsSolved: [
        'Stagnation ou baisse inexpliquée du trafic organique malgré la publication de contenus.',
        'Pages stratégiques (services, produits) indexées mais absentes de la première page de Google.',
        'Perte de visibilité à la suite d\'une refonte, d\'un changement de CMS ou d\'une migration de domaine.',
        'Absence de visibilité face à des concurrents pourtant moins établis sur votre marché.',
      ],
      whoNeedsIt: 'Les dirigeants de PME, responsables marketing ou équipes techniques qui veulent comprendre précisément pourquoi leur site ne génère pas assez de demandes entrantes avant d\'engager un budget d\'accompagnement ou une refonte.',
      included: [
        'Analyse du crawl, de l\'indexation réelle dans Google Search Console et du budget d\'exploration.',
        'Contrôle de l\'architecture des URL, de la profondeur de clic et du maillage interne.',
        'Mesure des performances web (Core Web Vitals : LCP, INP, CLS) sur mobile et ordinateur.',
        'Évaluation sémantique des pages clés, détection de la cannibalisation et des contenus faibles.',
        'Vérification du balisage Schema.org (JSON-LD) et de l\'extractibilité pour les moteurs IA (GEO).',
        'Étude comparative de 3 à 5 concurrents directs positionnés sur vos requêtes cibles.',
      ],
      howPerformed: 'Je réalise un crawl complet du site tel que Googlebot l\'explore, puis je croise ces données avec vos statistiques réelles dans Google Search Console. Chaque anomalie est vérifiée manuellement dans le code source avant d\'être classée selon son impact réel sur votre chiffre d\'affaires et sa complexité de mise en œuvre.',
      toolsAndMethods: [
        'Google Search Console (analyse de couverture d\'index, requêtes et CTR réel)',
        'Screaming Frog SEO Spider (exploration complète de l\'arborescence et des codes HTTP)',
        'PageSpeed Insights, Lighthouse & Chrome DevTools (diagnostic LCP, INP, CLS et rendu DOM)',
        'Schema Markup Validator & Rich Results Test (validation du graphe d\'entités JSON-LD)',
      ],
      expectedDeliverables: [
        'Document de synthèse stratégique lisible par la direction comme par les développeurs.',
        'Feuille de route opérationnelle priorisée en 3 niveaux (P1 Bloquant, P2 Fort levier, P3 Optimisation).',
        'Fichier d\'inventaire URL par URL (redirections, balises, statuts d\'indexation, pages à fusionner).',
        'Visioconférence de restitution d\'une heure avec session de questions-réponses.',
      ],
      successMetrics: [
        'Résolution des erreurs d\'indexation et hausse du ratio de pages utiles indexées.',
        'Progression des impressions et des positions sur les requêtes commerciales ciblées à 3 et 6 mois.',
        'Clarté opérationnelle : votre équipe sait exactement quoi corriger et dans quel ordre.',
      ],
      commonMistakes: [
        'Se fier uniquement à un score automatique en ligne (souvent superficiel et hors contexte métier).',
        'Corriger des centaines de détails mineurs (balises alt d\'icônes) en ignorant un blocage d\'architecture majeur.',
        'Commander un audit de 80 pages sans prévoir le temps ou l\'accompagnement nécessaire pour appliquer les correctifs.',
      ],
      faqs: [
        {
          question: 'En combien de temps un audit SEO complet est-il livré ?',
          answer: 'Comptez 7 à 14 jours ouvrés, suivis d\'une séance de restitution détaillée. Un accès à votre Google Search Console aide, mais il n\'est pas obligatoire.',
        },
        {
          question: 'Pouvez-vous appliquer vous-même les correctifs après l\'audit ?',
          answer: 'Oui. Selon votre CMS et votre organisation, je peux soit implémenter directement les optimisations, soit rédiger les spécifications techniques pour votre développeur et valider la mise en production.',
        },
      ],
      relatedLinks: [
        { label: 'Guide complet : pourquoi faire un audit SEO et comment l\'interpréter', href: '/blog/audit-seo-guide-complet/', type: 'blog' },
        { label: 'SEO technique : assainir les fondations du site', href: '/services/seo-technique/', type: 'service' },
        { label: 'Voir un aperçu interactif de livrable d\'audit', href: '/realisations/', type: 'method' },
      ],
      externalRef: {
        label: 'Documentation officielle Google Search Central — Guide de démarrage SEO',
        url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr',
      },
    },
  },
  {
    id: 'seo-technique',
    title: 'SEO technique',
    slug: '/services/seo-technique/',
    category: 'SEO Fondamental',
    shortDescription: 'Les fondations de votre site, comme pour une maison : exploration et indexation par Google, vitesse (Core Web Vitals) et données structurées Schema.org.',
    businessBenefit: 'Que Google et les robots des IA puissent explorer, comprendre et charger vos pages sans obstacle.',
    deliverables: ['Assainissement crawl & indexation', 'Core Web Vitals (LCP, INP, CLS)', 'Graphe JSON-LD Schema.org'],
    detail: {
      meaning: 'Le SEO technique regroupe l\'ensemble des optimisations structurelles et serveur qui permettent aux moteurs de recherche (Googlebot, Bingbot) et aux robots d\'IA (OAI-SearchBot, PerplexityBot) d\'explorer, de rendre et d\'indexer vos pages efficacement.',
      problemsSolved: [
        'Pages importantes marquées « Détectée, actuellement non indexée » ou « Explorée, actuellement non indexée ».',
        'Lenteurs de chargement sur mobile qui dégradent l\'expérience utilisateur et le taux de conversion.',
        'Dilution du budget de crawl dans des filtres à facettes, paramètres d\'URL ou pages dupliquées.',
        'Chutes de trafic lors d\'une refonte de site faute de plan de redirection 301 rigoureux.',
      ],
      whoNeedsIt: 'Les sites e-commerce, les sites vitrines ayant accumulé de la dette technique, les entreprises préparant une refonte web, ou tout site dont les contenus de qualité peinent à se positionner à cause de freins structurels.',
      included: [
        'Configuration et nettoyage des fichiers robots.txt, sitemaps XML et en-têtes HTTP.',
        'Gestion des balises canonical, des chaînes de redirections 301 et des erreurs 404/410.',
        'Optimisation des Core Web Vitals : chargement du LCP (≤ 2,5 s), réactivité INP (≤ 200 ms) et stabilité CLS (≤ 0,1).',
        'Conception et déploiement d\'un graphe de données structurées JSON-LD interconnecté via @id.',
        'Accompagnement de migration / refonte : recette pré-production et surveillance post-mise en ligne.',
      ],
      howPerformed: 'J\'analyse la manière dont votre serveur et votre code front-end répondent aux robots d\'indexation. J\'élimine les ressources bloquantes, je nettoie les URL inutiles et je structure l\'arborescence pour que chaque page stratégique reçoive un maximum de signal interne.',
      toolsAndMethods: [
        'Rapport d\'indexation et statistiques d\'exploration Google Search Console',
        'Chrome User Experience Report (CrUX) & PageSpeed Insights',
        'Screaming Frog & analyse des journaux/en-têtes serveur',
        'Spécifications Schema.org et validateurs JSON-LD',
      ],
      expectedDeliverables: [
        'Cahier des charges technique précis et actionnable (ou intervention directe sur le code/CMS).',
        'Plan de redirection 301 complet en cas de refonte ou de nettoyage d\'URL.',
        'Scripts JSON-LD sur mesure prêts à intégrer (Organization, ProfessionalService, Service, Article, FAQPage).',
        'Rapport de contrôle après déploiement validant la résolution des anomalies.',
      ],
      successMetrics: [
        'Réduction drastique des pages exclues par erreur dans la Search Console.',
        'Passage au vert des Core Web Vitals sur mobile et desktop.',
        'Indexation rapide des nouvelles pages publiées et stabilité des positions après refonte.',
      ],
      commonMistakes: [
        'Lancer une refonte graphique sans mapper les anciennes URL vers les nouvelles (perte immédiate d\'historique SEO).',
        'Empiler les extensions ou scripts tiers lourds qui paralysent le temps de réponse mobile (INP).',
        'Bloquer par erreur des fichiers CSS/JS indispensables au rendu de la page dans le robots.txt.',
      ],
      faqs: [
        {
          question: 'Le SEO technique suffit-il à lui seul pour être premier sur Google ?',
          answer: 'Non : le SEO technique est une condition nécessaire mais non suffisante. Il lève les freins et permet à vos pages de concourir à armes égales, mais c\'est la pertinence du contenu et l\'autorité du domaine qui font la différence finale.',
        },
        {
          question: 'Sur quels CMS et technologies intervenez-vous ?',
          answer: 'Je travaille sur WordPress, Shopify, Wix et Astro. J\'adapte mes recommandations à ce que votre plateforme permet.',
        },
      ],
      relatedLinks: [
        { label: 'Comprendre et améliorer vos scores Core Web Vitals', href: '/blog/core-web-vitals-2026/', type: 'blog' },
        { label: 'Maillage interne : la stratégie sous-estimée', href: '/blog/maillage-interne-strategie-seo/', type: 'blog' },
        { label: 'Audit SEO complet : diagnostiquer votre site', href: '/services/audit-seo/', type: 'service' },
      ],
      externalRef: {
        label: 'Documentation web.dev (Google) — Comprendre les Core Web Vitals',
        url: 'https://web.dev/articles/vitals?hl=fr',
      },
    },
  },
  {
    id: 'seo-contenu',
    title: 'SEO contenu & sémantique',
    slug: '/services/seo-contenu/',
    category: 'SEO Fondamental',
    shortDescription: 'Ce que cherchent vos clients, le plan de vos pages, des textes clairs et des liens entre vos pages (maillage interne).',
    businessBenefit: 'Attirer des personnes qui cherchent exactement ce que vous proposez, et les convaincre avec des pages utiles.',
    deliverables: ['Cartographie d\'intentions & mots-clés', 'Cocons sémantiques & maillage', 'Optimisation on-page & briefs'],
    detail: {
      meaning: 'Le SEO éditorial et sémantique consiste à aligner l\'architecture et le contenu de votre site sur la manière réelle dont vos futurs clients formulent leurs besoins — des requêtes transactionnelles directes aux questions complexes posées aux moteurs IA.',
      problemsSolved: [
        'Trafic non qualifié qui génère des visites d\'information mais aucune prise de contact.',
        'Plusieurs pages du site qui se concurrencent sur le même mot-clé (cannibalisation sémantique).',
        'Pages de services trop courtes ou génériques qui ne démontrent pas votre maîtrise du sujet.',
        'Articles de blog isolés qui ne transmettent aucune autorité vers vos pages commerciales.',
      ],
      whoNeedsIt: 'Les entreprises B2B et B2C dont le savoir-faire réel est supérieur à ce que montre leur site actuel, et qui souhaitent transformer leurs pages en véritables arguments commerciaux disponibles 24 h/24.',
      included: [
        'Recherche approfondie de mots-clés et classification par intention (informationnelle, commerciale, locale).',
        'Conception de l\'arborescence éditoriale (pages piliers, pages enfants et articles de support).',
        'Rédaction de briefs SEO détaillés (structure H1-H3, entités à couvrir, questions utilisateurs, sources).',
        'Réécriture et optimisation on-page des balises title, méta-descriptions, chapôs et contenus existants.',
        'Mise en place d\'un maillage interne stratégique avec des ancres descriptives et naturelles.',
      ],
      howPerformed: 'J\'analyse les pages actuellement classées en tête sur vos requêtes stratégiques ainsi que les données de votre Search Console pour identifier les écarts de couverture thématique (« content gaps »). Chaque contenu est structuré pour offrir une réponse directe, documentée et supérieure aux résultats génériques.',
      toolsAndMethods: [
        'Analyse des SERP Google et extraction des intentions réelles (People Also Ask, entités associées)',
        'Google Search Console (requêtes à fort potentiel en positions 5 à 20)',
        'Structuration en grappes thématiques (topic clusters) et maillage en silo ouvert',
        'Rédaction orientée E-E-A-T et réponses extractibles pour le GEO',
      ],
      expectedDeliverables: [
        'Matrice complète mots-clés / intentions / URL cibles (sans doublon ni cannibalisation).',
        'Plan de publication éditorial priorisé selon le retour sur investissement attendu.',
        'Briefs rédactionnels complets ou textes optimisés prêts à intégrer.',
        'Schéma de maillage interne reliant articles conseils et pages de conversion.',
      ],
      successMetrics: [
        'Hausse du taux de clic (CTR) dans les résultats de recherche grâce à des balises title et meta travaillées.',
        'Augmentation du nombre de mots-clés qualifiés positionnés dans le Top 10 et Top 3.',
        'Taux d\'engagement et de conversion accru des visiteurs issus de la recherche organique.',
      ],
      commonMistakes: [
        'Publier en masse des textes générés par IA sans relecture métier ni valeur ajoutée originale.',
        'Répéter mécaniquement un mot-clé exact dans chaque paragraphe au détriment de la lisibilité.',
        'Créer dix petites pages quasi identiques au lieu d\'une page de référence complète et structurée.',
      ],
      faqs: [
        {
          question: 'Rédigez-vous les textes vous-même ou accompagnez-vous nos équipes ?',
          answer: 'Les deux formules sont possibles : je peux rédiger ou réécrire directement vos pages stratégiques, ou fournir des briefs précis à vos équipes internes et assurer la relecture SEO finale.',
        },
        {
          question: 'Faut-il obligatoirement tenir un blog pour réussir son SEO ?',
          answer: 'Pas toujours. La priorité absolue reste la qualité et la profondeur de vos pages de services ou de catégories. Le blog intervient ensuite pour capter les questions en amont du parcours d\'achat et renforcer l\'autorité thématique de vos pages commerciales.',
        },
      ],
      relatedLinks: [
        { label: 'Guide pratique : rédiger vos balises title et méta-descriptions', href: '/blog/balises-title-meta-description-guide/', type: 'blog' },
        { label: 'Maillage interne : structurer vos liens pour le SEO', href: '/blog/maillage-interne-strategie-seo/', type: 'blog' },
        { label: 'GEO : rendre vos contenus citables par les IA', href: '/services/geo/', type: 'service' },
      ],
      externalRef: {
        label: 'Google Search Central — Créer un contenu utile, fiable et axé sur l\'humain',
        url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=fr',
      },
    },
  },
  {
    id: 'seo-local',
    title: 'SEO local & territoire',
    slug: '/services/seo-local/',
    category: 'Ancrage Local',
    shortDescription: 'Votre visibilité sur Google Maps (le « Pack Local »), votre fiche Google Business Profile et des pages pour votre zone, en Bretagne et dans le Grand Ouest.',
    businessBenefit: 'Être visible au moment où quelqu\'un près de chez vous cherche votre service.',
    deliverables: ['Optimisation Google Business Profile', 'Cohérence NAP & citations locales', 'Pages locales à valeur ajoutée'],
    detail: {
      meaning: 'Le SEO local regroupe les techniques permettant à une entreprise d\'apparaître simultanément dans le Pack Local Google Maps (les 3 établissements affichés avec la carte), dans les résultats organiques géolocalisés et dans les recommandations locales des moteurs IA.',
      problemsSolved: [
        'Entreprise invisible sur Google Maps alors qu\'elle est implantée ou intervient activement sur sa zone.',
        'Concurrents moins qualifiés qui captent l\'essentiel des appels locaux grâce à une fiche mieux renseignée.',
        'Informations contradictoires (nom, adresse, téléphone) dispersées sur les annuaires professionnels.',
        'Site web qui ne mentionne pas clairement son périmètre d\'intervention (Rennes, Vitré, Laval, Fougères, etc.).',
      ],
      whoNeedsIt: 'Les PME régionales, cabinets de conseil, professions libérales, artisans, commerces et entreprises de services B2B qui tirent tout ou partie de leur clientèle d\'un territoire précis (Ille-et-Vilaine, Mayenne, Loire-Atlantique, Bretagne).',
      included: [
        'Audit et optimisation complète de votre fiche Google Business Profile (catégories primaire et secondaires, services, attributs, description, médias).',
        'Harmonisation de la cohérence NAP (Nom, Adresse, Téléphone) et inscriptions ciblées sur les annuaires locaux et sectoriels légitimes.',
        'Création ou refonte de pages locales utiles, documentées et propres à chaque bassin économique (sans pages satellites dupliquées).',
        'Mise en place d\'une méthode simple et conforme pour collecter les avis clients et y répondre.',
        'Déploiement du balisage Schema.org LocalBusiness / ProfessionalService avec areaServed précis.',
      ],
      howPerformed: 'J\'analyse la concurrence sur le Pack Local de votre zone de chalandise et je vérifie l\'alignement entre votre fiche Google Business Profile et les pages de votre site. Je construis des signaux géographiques authentiques (ancrage économique local, références régionales, maillage territorial).',
      toolsAndMethods: [
        'Google Business Profile Manager & suivi des interactions locales (appels, itinéraires, clics)',
        'Google Search Console (filtrage des requêtes géolocalisées par ville et département)',
        'Audit de cohérence des citations locales (PagesJaunes, CCI, annuaires métiers, France Num)',
        'Balisage Schema.org géo-structuré relié aux entités Wikidata des communes',
      ],
      expectedDeliverables: [
        'Fiche Google Business Profile entièrement optimisée et sécurisée.',
        'Guide interne de collecte et de réponse aux avis clients.',
        'Pages d\'intervention locale rédigées sur mesure et reliées à vos pages de services.',
        'Tableau de suivi mensuel des impressions locales, appels et demandes d\'itinéraire.',
      ],
      successMetrics: [
        'Progression de la visibilité sur les requêtes « métier + ville » (ex. Rennes, Vitré, Laval, Fougères).',
        'Augmentation mesurable des appels téléphoniques, clics vers le site et demandes de contact locaux.',
        'Renforcement durable de la réputation en ligne grâce à des avis clients réguliers et authentiques.',
      ],
      commonMistakes: [
        'Générer des dizaines de pages « ville » copiées-collées en changeant uniquement le nom de la commune (pratique pénalisée par Google).',
        'Bourrer le nom de sa fiche Google Business Profile de mots-clés artificiels (risque élevé de suspension de la fiche).',
        'Laisser sa fiche sans activité ni réponse aux avis pendant plusieurs mois.',
      ],
      faqs: [
        {
          question: 'Je n\'ai pas de boutique ouverte au public, puis-je quand même faire du SEO local ?',
          answer: 'Tout à fait. Google Business Profile permet de configurer une entreprise en mode « zone de service » (Service Area Business) sans afficher d\'adresse de réception, tout en renforçant votre ancrage territorial sur votre site web.',
        },
        {
          question: 'Faut-il créer une page par ville autour de son entreprise ?',
          answer: 'Uniquement pour les pôles économiques où vous avez une véritable légitimité d\'intervention et où vous pouvez apporter un contenu spécifique. Mieux vaut 5 à 7 pages locales solides et documentées que 50 pages vides.',
        },
      ],
      relatedLinks: [
        { label: 'Guide complet du SEO local pour les entreprises en Bretagne', href: '/blog/guide-seo-local-bretagne/', type: 'blog' },
        { label: 'Consultant SEO à Rennes : accompagnement local', href: '/zones-intervention/seo-rennes/', type: 'local' },
        { label: 'Découvrir toutes les zones d\'intervention (Grand Ouest)', href: '/zones-intervention/', type: 'local' },
      ],
      externalRef: {
        label: 'Aide officielle Google Business Profile — Améliorer votre classement local sur Google',
        url: 'https://support.google.com/business/answer/7091?hl=fr',
      },
    },
  },
  {
    id: 'strategie-seo',
    title: 'Stratégie & accompagnement SEO',
    slug: '/services/strategie-seo/',
    category: 'Diagnostic & Stratégie',
    shortDescription: 'Un suivi chaque mois, une feuille de route chaque trimestre et un travail régulier, pour faire progresser vos visites depuis Google dans la durée.',
    businessBenefit: 'Avoir un consultant SEO à vos côtés, qui transforme le plan en actions concrètes chaque mois. Vous savez ce qui est fait chaque mois.',
    deliverables: ['Feuille de route trimestrielle', 'Mise en œuvre & suivi mensuel', 'Reporting orienté conversions'],
    detail: {
      meaning: 'La stratégie et l\'accompagnement SEO consistent à piloter votre visibilité organique dans la durée. Une fois le diagnostic posé, j\'accompagne votre entreprise mois après mois pour déployer les optimisations techniques, produire les contenus stratégiques, développer l\'autorité du domaine et ajuster le tir selon les résultats réels.',
      problemsSolved: [
        'Manque de temps ou de compétence interne pour appliquer les recommandations d\'un audit SEO.',
        'Actions SEO ponctuelles et décousues qui ne produisent aucun effet cumulatif.',
        'Difficulté à arbitrer entre les chantiers techniques, la création de contenu et le développement de notoriété.',
        'Absence de visibilité claire sur le retour sur investissement des efforts marketing.',
      ],
      whoNeedsIt: 'Les PME et ETI qui souhaitent faire de la recherche organique (Google et moteurs IA) un canal d\'acquisition prévisible et rentable, avec un consultant senior impliqué à leurs côtés sans la lourdeur d\'une grande agence.',
      included: [
        'Définition de la feuille de route trimestrielle alignée sur vos priorités commerciales et saisonnières.',
        'Mise en œuvre opérationnelle mensuelle (optimisations on-page, création/enrichissement de pages, maillage interne).',
        'Développement éthique de l\'autorité (relations partenaires, citations métier, contenus de référence Linkbaiting).',
        'Suivi mensuel des indicateurs clés (impressions, clics qualifiés, positions stratégiques, demandes de contact).',
        'Point d\'étape régulier en direct avec moi et support réactif tout au long du mois.',
      ],
      howPerformed: 'Chaque trimestre, nous fixons des objectifs précis et réalistes. Chaque mois, j\'exécute les chantiers prioritaires convenus, je contrôle l\'impact des actions précédentes dans la Search Console et je vous présente un bilan clair : ce qui a été fait, ce qui progresse et les priorités du mois suivant.',
      toolsAndMethods: [
        'Méthode A.R.C. (Accessibilité technique, Pertinence & Entités, Citations & Autorité)',
        'Suivi continu Google Search Console & Analytics',
        'Matrice de priorisation Impact Business vs. Effort d\'implémentation',
        'Veille algorithmique Google et évolution des moteurs IA',
      ],
      expectedDeliverables: [
        'Feuille de route SEO & GEO partagée et mise à jour en continu.',
        'Livrables mensuels concrets (pages optimisées, briefs, correctifs techniques, balisage).',
        'Compte rendu mensuel synthétique focalisé sur le trafic qualifié et les opportunités commerciales.',
        'Point téléphonique ou visioconférence mensuel d\'analyse et de décision.',
      ],
      successMetrics: [
        'Croissance régulière du trafic organique hors marque sur vos pages à forte valeur commerciale.',
        'Augmentation du volume et de la qualité des prises de contact (formulaires, appels, devis).',
        'Consolidation durable de vos positions face aux évolutions algorithmiques.',
      ],
      commonMistakes: [
        'Arrêter tout effort SEO au bout de deux mois alors que l\'effet cumulatif commence tout juste à opérer.',
        'Sous-traiter à un prestataire qui envoie un rapport automatique mensuel sans jamais modifier une seule page du site.',
        'Acheter des packs de liens artificiels bon marché qui exposent le domaine à une pénalité durable.',
      ],
      faqs: [
        {
          question: 'Imposez-vous un engagement de 12 ou 24 mois ?',
          answer: 'Non. Le SEO demande en général 3 à 6 mois pour montrer ses premiers effets, mais je privilégie des cycles trimestriels clairs : la confiance se renouvelle par la qualité du travail accompli, pas par un contrat verrouillé.',
        },
        {
          question: 'Quelle différence avec l\'accompagnement d\'une agence SEO ?',
          answer: 'Vous travaillez directement avec le consultant qui réalise l\'analyse et les optimisations. Il n\'y a ni commercial intermédiaire, ni transfert de votre dossier à un profil junior.',
        },
      ],
      relatedLinks: [
        { label: 'Consultant SEO vs Agence SEO : comment choisir ?', href: '/blog/consultant-seo-vs-agence-comment-choisir/', type: 'blog' },
        { label: 'Découvrir ma méthodologie de travail en 8 étapes', href: '/approche/', type: 'method' },
        { label: 'Audit SEO : le point de départ d\'une stratégie solide', href: '/services/audit-seo/', type: 'service' },
      ],
    },
  },
  {
    id: 'geo',
    title: 'GEO — visibilité moteurs IA',
    slug: '/services/geo/',
    category: 'GEO & Moteurs IA',
    shortDescription: "Je rends vos contenus et les informations sur votre entreprise clairs pour les assistants IA, pour qu'ils puissent vous comprendre et vous citer.",
    businessBenefit: "Aider vos futurs clients à vous trouver quand ils posent leurs questions à un assistant IA, avec des informations justes sur votre entreprise.",
    deliverables: ['État des lieux de votre visibilité IA', 'Données structurées & llms.txt', 'Pages plus claires'],
    detail: {
      meaning: "Le GEO (Generative Engine Optimization) consiste à rendre votre site et les informations sur votre entreprise faciles à trouver, à comprendre et à citer par les assistants IA. Pour Google, c'est toujours du SEO : on part des mêmes bases, avec un vrai soin pour la clarté.",
      problemsSolved: [
        "Votre entreprise n'apparaît pas quand un client demande un conseil à un assistant IA.",
        'Un assistant IA donne des informations fausses ou dépassées sur vos services.',
        "Vos pages restent trop vagues : un client, ou une IA, n'y trouve pas de réponse précise.",
        "Votre nom, votre adresse ou votre activité ne sont pas les mêmes d'un site à l'autre.",
      ],
      whoNeedsIt: "Les TPE, PME et cabinets dont les clients comparent les prestataires en posant des questions détaillées à un assistant IA. Si votre site n'est pas encore bien visible sur Google, commencez plutôt par le SEO.",
      included: [
        'Un test des réponses que donnent les assistants IA à une série de questions sur votre métier et votre zone.',
        "Des données structurées complètes : un code invisible qui décrit votre entreprise, son dirigeant et ses services. Utile pour le SEO, pas obligatoire pour les réponses IA de Google.",
        "Un fichier llms.txt, qui résume votre offre pour les outils d'IA qui le lisent. Google ne l'utilise pas pour sa recherche.",
        'La réorganisation de vos pages clés : définitions claires, faits avec leur source, tableaux comparatifs et questions fréquentes.',
        'La mise en cohérence de vos informations ailleurs sur le web : profils professionnels et annuaires sérieux.',
      ],
      howPerformed: "Je commence par les bases du SEO. Je vérifie que Google, Bing et les robots de recherche des assistants IA peuvent lire vos pages. Ensuite, je clarifie vos textes et vos données structurées, pour qu'ils disent la même chose partout.",
      toolsAndMethods: [
        'Questions posées à la main à plusieurs assistants IA, avec un relevé des réponses et des sources',
        'Données structurées Schema.org reliées à vos profils officiels, et à Wikidata quand une fiche existe',
        'Contrôle du fichier robots.txt, qui dit aux robots des IA où ils peuvent aller, et fichier llms.txt',
        'Réécriture autour de réponses directes et de preuves que vos clients peuvent vérifier',
      ],
      expectedDeliverables: [
        'Un état des lieux de ce que les assistants IA comprennent et disent de votre entreprise.',
        'Vos données structurées et votre fichier llms.txt, installés sur votre site.',
        'Des recommandations de réécriture appliquées à vos pages les plus importantes.',
        "Un plan pour qu'on parle de vous ailleurs, honnêtement : profils, annuaires, mentions méritées.",
      ],
      successMetrics: [
        'Des données structurées sans erreur dans les outils de test Schema.org.',
        'Des réponses plus justes quand un assistant IA décrit votre entreprise et vos services.',
        "L'évolution des visites venues des assistants IA, quand on peut les identifier, et des recherches longues et précises.",
      ],
      commonMistakes: [
        "Croire qu'on peut garantir une citation : les réponses changent selon la question, le moment et la personne.",
        'Oublier les bases du SEO : une page que les moteurs ne peuvent pas lire peut difficilement servir de source.',
        "Bloquer tous les robots des IA dans le fichier robots.txt, puis s'étonner de ne pas être cité.",
      ],
      faqs: [
        {
          question: 'Pouvez-vous garantir que les assistants IA recommanderont mon entreprise ?',
          answer: "Non, et personne ne peut le promettre sérieusement. Les réponses changent selon la question et la personne qui la pose. Je peux repérer ce qui bloque et rendre vos informations claires et exactes. Le choix final revient à l'outil.",
        },
        {
          question: 'Faut-il choisir entre SEO et GEO ?',
          answer: "Non. Les deux partent du même travail : un site lisible, des pages utiles et des informations justes. Si vous hésitez, commencez par le SEO : il sert aussi au GEO.",
        },
      ],
      relatedLinks: [
        { label: 'Guide GEO pour les petites entreprises', href: '/blog/guide-geo-petite-entreprise/', type: 'blog' },
        { label: 'SEO vs GEO : quelle différence ?', href: '/blog/seo-vs-geo/', type: 'blog' },
        { label: 'SEO contenu : des pages qui répondent à vos clients', href: '/services/seo-contenu/', type: 'service' },
        { label: "Voir ce que j'ai mis en place sur ujjwal-seo.com", href: '/realisations/', type: 'method' },
      ],
      externalRef: {
        label: "Google : optimiser son site pour les fonctionnalités d'IA de la recherche",
        url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=fr',
      },
    },
  },
];
