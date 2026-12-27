/**
 * UI strings shared by the layout, header, footer and contact form.
 * French values are the exact current site text.
 * English values: British English, reviewed by Emma on 29 Nov 2026.
 * Page content (headings, body copy) does NOT go here: it lives in the pages.
 */
import type { Lang } from './routes';

const fr = {
  // BaseLayout
  'layout.skipLink': 'Aller au contenu principal',
  'layout.ogImageAlt': 'Ujjwal SEO — Consultant SEO & GEO indépendant',

  // Header
  'header.logoAria': "Ujjwal SEO — Retour à l'accueil",
  'header.navAria': 'Navigation principale',
  'header.mobileDialogAria': 'Menu principal',
  'header.mobileNavAria': 'Navigation mobile',
  'header.cta': 'Parler de votre projet',
  'header.menuOpen': 'Ouvrir le menu',
  'header.menuClose': 'Fermer le menu',
  'header.nav.home': 'Accueil',
  'header.nav.services': 'Services',
  'header.nav.approach': 'Approche',
  'header.nav.work': 'Réalisations',
  'header.nav.about': 'À propos',
  'header.nav.blog': 'Blog',
  'header.nav.zones': 'Zones',
  'header.nav.contact': 'Contact',
  'header.switchAria': 'Langue du site',
  'header.switchTitle': 'Read this page in English',
  'header.switchTitleHome': 'Go to the English home page (this page is only in French)',
  'common.inFrench': '', // only used on English pages

  // Footer
  'footer.logoAria': 'Ujjwal SEO — Consultant SEO & GEO',
  'footer.badge': 'Consultant SEO & GEO',
  'footer.tagline':
    "Un accompagnement indépendant pour les entreprises qui veulent être trouvées : sur Google, sur Google Maps et dans les réponses des assistants IA.",
  'footer.cta': 'Parler de votre projet',
  'footer.socialAria': 'Réseaux sociaux et contact direct',
  'footer.linkedin': "Profil LinkedIn d'Ujjwal Lage",
  'footer.instagram': 'Instagram Ujjwal SEO',
  'footer.facebook': 'Page Facebook Ujjwal SEO',
  'footer.google': "Fiche Google d'Ujjwal SEO (avis Google, ouvre Google Maps)",
  'footer.googleTitle': 'Avis Google / Google Maps',
  'footer.whatsapp': 'Échanger directement sur WhatsApp',
  'footer.navAria': 'Navigation pied de page',
  'footer.col.services': 'Expertises & services',
  'footer.col.navigation': 'Navigation',
  'footer.col.zones': 'Rayonnement & zones',
  'footer.svc.overview': "Vue d'ensemble des services",
  'footer.svc.audit': 'Audit SEO complet',
  'footer.svc.technical': 'SEO technique',
  'footer.svc.content': 'SEO contenu & sémantique',
  'footer.svc.local': 'SEO Local & Google Maps',
  'footer.svc.strategy': 'Stratégie SEO',
  'footer.svc.geo': 'GEO (Search IA & LLM)',
  'footer.nav.home': 'Accueil',
  'footer.nav.approach': 'Approche & méthode (8 étapes)',
  'footer.nav.work': 'Réalisations & livrables',
  'footer.nav.about': "À propos d'Ujjwal Lage",
  'footer.nav.blog': 'Blog & analyses SEO/GEO',
  'footer.nav.book': 'Réserver un appel (30 min)',
  'footer.nav.contact': 'Contact & devis',
  'footer.copyrightRole': 'Consultant SEO & GEO indépendant',
  'footer.copyrightRights': 'Tous droits réservés.',
  'footer.legalAria': 'Liens légaux',
  'footer.legal.notice': 'Mentions légales',
  'footer.legal.privacy': 'Politique de confidentialité',
  'footer.legal.cookies': 'Gérer les cookies',

  // Consent banner (Google Analytics)
  'consent.aria': 'Choix des cookies',
  'consent.text':
    "Acceptez-vous des cookies de mesure d'audience ? Avec Google Analytics, ils m'aident à voir quelles pages vous sont utiles. Pas de publicité, et vous pouvez changer d'avis à tout moment en bas de page.",
  'consent.more': 'En savoir plus',
  'consent.refuse': 'Refuser',
  'consent.accept': 'Accepter',

  // ContactForm
  'form.aria': 'Formulaire de contact',
  'form.honeypot': 'Ne pas remplir : ',
  'form.requiredNote': '* champs obligatoires',
  'form.name': 'Nom',
  'form.namePlaceholder': 'Votre nom',
  'form.email': 'Adresse e-mail',
  'form.emailPlaceholder': 'vous@example.com',
  'form.website': 'URL de votre site web',
  'form.websitePlaceholder': 'https://votre-site.fr',
  'form.message': 'Votre message',
  'form.messagePlaceholder': 'Décrivez votre projet, vos objectifs et vos questions…',
  'form.consentBefore':
    "J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la ",
  'form.consentLink': 'politique de confidentialité',
  'form.consentAfter': ". Aucune donnée n'est revendue à des tiers.",
  'form.submit': 'Envoyer ma demande',

  // Year-end offer 2026 (temporary, see docs/year-end-offer.md)
  'offer.text':
    "Offre de fin d'année : −50 % sur votre première prestation pour toute prise de contact avant le 31 décembre 2026. Réservé aux nouveaux clients.",
} as const;

export type UiKey = keyof typeof fr;

const en: Record<UiKey, string> = {
  'layout.skipLink': 'Skip to main content',
  'layout.ogImageAlt': 'Ujjwal SEO — Freelance SEO & GEO consultant',

  'header.logoAria': 'Ujjwal SEO — Home page',
  'header.navAria': 'Main navigation',
  'header.mobileDialogAria': 'Main menu',
  'header.mobileNavAria': 'Mobile navigation',
  'header.cta': 'Discuss your project',
  'header.menuOpen': 'Open menu',
  'header.menuClose': 'Close menu',
  'header.nav.home': 'Home',
  'header.nav.services': 'Services',
  'header.nav.approach': 'Approach',
  'header.nav.work': 'Work',
  'header.nav.about': 'About',
  'header.nav.blog': 'Blog',
  'header.nav.zones': '', // not shown in English (no regional pages)
  'header.nav.contact': 'Contact',
  'header.switchAria': 'Site language',
  'header.switchTitle': 'Lire cette page en français',
  'header.switchTitleHome': "Aller à l'accueil en français",
  'common.inFrench': ' (in French)', // marker for links from English pages to French-only pages

  'footer.logoAria': 'Ujjwal SEO — SEO & GEO consultant',
  'footer.badge': 'SEO & GEO consultant',
  'footer.tagline':
    'Freelance help for businesses that want to be found: on Google, on Google Maps and in the answers of AI assistants.',
  'footer.cta': 'Discuss your project',
  'footer.socialAria': 'Social media and direct contact',
  'footer.linkedin': "Ujjwal Lage's LinkedIn profile",
  'footer.instagram': 'Ujjwal SEO on Instagram',
  'footer.facebook': 'Ujjwal SEO Facebook page',
  'footer.google': "Ujjwal SEO's Google Business Profile (Google reviews, opens Google Maps)",
  'footer.googleTitle': 'Google reviews / Google Maps',
  'footer.whatsapp': 'Chat directly on WhatsApp',
  'footer.navAria': 'Footer navigation',
  'footer.col.services': 'Expertise & services',
  'footer.col.navigation': 'Navigation',
  'footer.col.zones': '', // column dropped in English
  'footer.svc.overview': 'Services overview',
  'footer.svc.audit': 'Full SEO audit',
  'footer.svc.technical': 'Technical SEO',
  'footer.svc.content': 'Content & semantic SEO',
  'footer.svc.local': 'Local SEO & Google Maps',
  'footer.svc.strategy': 'SEO strategy',
  'footer.svc.geo': 'GEO (AI search & LLMs)',
  'footer.nav.home': 'Home',
  'footer.nav.approach': 'Approach & method (8 steps)',
  'footer.nav.work': 'Work & deliverables',
  'footer.nav.about': 'About Ujjwal Lage',
  'footer.nav.blog': 'Blog & SEO/GEO analysis',
  'footer.nav.book': 'Book a call (30 min)',
  'footer.nav.contact': 'Contact & quotes',
  'footer.copyrightRole': 'Freelance SEO & GEO consultant',
  'footer.copyrightRights': 'All rights reserved.',
  'footer.legalAria': 'Legal links',
  'footer.legal.notice': 'Legal notice (in French)',
  'footer.legal.privacy': 'Privacy policy (in French)',
  'footer.legal.cookies': 'Cookie settings',

  'consent.aria': 'Cookie choices',
  'consent.text':
    'Do you accept audience measurement cookies? With Google Analytics, they help me see which pages are useful to you. No advertising, and you can change your mind at any time at the bottom of the page.',
  'consent.more': 'Learn more (in French)',
  'consent.refuse': 'Refuse',
  'consent.accept': 'Accept',

  'form.aria': 'Contact form',
  'form.honeypot': 'Do not fill in: ',
  'form.requiredNote': '* required fields',
  'form.name': 'Name',
  'form.namePlaceholder': 'Your name',
  'form.email': 'Email address',
  'form.emailPlaceholder': 'you@example.com',
  'form.website': 'Your website URL',
  'form.websitePlaceholder': 'https://your-website.com',
  'form.message': 'Your message',
  'form.messagePlaceholder': 'Describe your project, your goals and your questions…',
  'form.consentBefore':
    'I agree that my data may be used to handle my request, in line with the ',
  'form.consentLink': 'privacy policy (in French)',
  'form.consentAfter': '. No data is sold to third parties.',
  'form.submit': 'Send my request',

  'offer.text':
    'Year-end offer: 50% off your first service when you get in touch by 31 December 2026. New clients only.',
};

const dictionaries: Record<Lang, Record<UiKey, string>> = { fr, en };

export function t(lang: Lang, key: UiKey): string {
  return dictionaries[lang][key];
}
