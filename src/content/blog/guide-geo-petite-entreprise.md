---
title: "Guide GEO : comment faire citer votre entreprise par les assistants IA"
metaTitle: "Guide GEO pour TPE : être cité par les assistants IA"
description: "Guide GEO pour TPE et PME : comment les assistants IA choisissent leurs sources, quoi vérifier sur votre site, un plan en 6 étapes et comment mesurer."
pubDate: 2026-12-27
author: "Ujjwal Lage"
categories: ["GEO"]
tags: ["GEO", "assistants IA", "AI Overviews", "robots.txt", "llms.txt", "Google Business Profile", "données structurées", "petite entreprise"]
featuredImage: "/assets/blog/guide-geo.jpg"
featuredImageAlt: "Couverture du guide GEO : titre « comment faire citer votre entreprise par les assistants IA » en lettres blanches sur fond bleu"
relatedArticles: ["ai-overviews-impact-petite-entreprise", "seo-vs-geo", "guide-seo-local-bretagne"]
relatedServices: ["geo", "seo-local", "seo-technique"]
draft: false
---

Certains clients posent désormais leur question à un assistant IA au lieu de taper trois mots dans Google. « Quel couvreur sérieux près de chez moi ? » « Comment choisir un expert-comptable pour une petite SARL ? » L'assistant répond en quelques lignes, et cite parfois deux ou trois sites.

Si vous dirigez une TPE ou une PME, la question est simple : comment faire pour que votre entreprise fasse partie de ces sources ? Il n'y a pas de bouton magique. Mais il y a des choses concrètes à vérifier, et la plupart sont à votre portée.

## Le GEO en deux mots, et ce qu'en dit Google

Le GEO (Generative Engine Optimization) consiste à rendre votre site et les informations sur votre entreprise faciles à trouver, à comprendre et à citer par les assistants IA. Ces outils écrivent une réponse au lieu d'afficher une liste de liens. Votre but : être l'une des sources qu'ils citent quand on parle de votre métier.

La différence détaillée avec le SEO est dans [mon article SEO vs GEO](/blog/seo-vs-geo/).

Un point important avant d'aller plus loin. Google a publié une page sur [les fonctionnalités d'IA de la recherche et votre site](https://developers.google.com/search/docs/appearance/ai-features). Il y écrit que les bonnes pratiques du SEO restent valables. Pour Google, optimiser pour ses réponses IA, c'est toujours du SEO. Il n'y a pas de fichier spécial ni de balisage particulier à ajouter. Google conseille même de bien examiner les conseils « GEO » venant de tiers avant de les appliquer.

Le GEO n'est pas une recette secrète : c'est du bon référencement, avec un vrai soin pour la clarté et la cohérence de vos informations.

## Comment les assistants IA choisissent les pages qu'ils citent

Imaginez un journaliste qui prépare un article sur votre métier. Il pose plusieurs questions autour du sujet, lit les réponses, puis cite les personnes qui ont été claires et qui ont l'air fiables. Un assistant IA fait un peu la même chose.

Chez Google, ce mécanisme a un nom : le « query fan-out ». Le système lance plusieurs recherches liées en même temps, puis s'appuie sur le classement habituel de Google Search pour trouver des pages pertinentes dans son index. Il affiche ensuite des liens vers les pages qui appuient sa réponse. Pour être éligible, une page doit être indexée et pouvoir s'afficher dans Google avec un extrait. Votre site doit aussi être « inclus » dans le réglage Search Console pour l'IA générative, ce qui est le cas par défaut. Google précise que cela ne garantit rien.

Les autres assistants ont leurs propres robots, qui parcourent le web pour leur recherche. On en reparle plus bas.

### Pourquoi votre site n'est pas cité

Quand une petite entreprise n'apparaît jamais, les causes sont souvent les mêmes :

- **La page n'est pas indexée**, ou elle est bloquée par une erreur technique. Si Google ou les autres robots ne la lisent pas, personne ne peut la citer.
- **Les robots des assistants sont bloqués** dans votre fichier robots.txt, parfois par une extension installée il y a des années.
- **La réponse n'est pas écrite sur la page.** Vos tarifs, votre zone ou vos délais sont dans votre tête, ou dans une image, mais pas dans le texte.
- **Personne d'autre ne parle de vous.** Pas d'avis, pas d'annuaire, pas de mention dans la presse locale. L'assistant a peu d'éléments pour vous juger fiable.

Les deux premières causes se corrigent vite. La troisième demande un peu de rédaction. La quatrième prend du temps, et c'est normal.

## Les robots des IA : ce que votre robots.txt leur dit

Le fichier robots.txt, c'est le panneau sur la porte de votre boutique. Il dit quels visiteurs automatiques peuvent entrer. Chaque entreprise d'IA a souvent un robot pour la recherche et un autre pour l'entraînement de ses modèles. Ce n'est pas la même chose.

| Entreprise | Robot utilisé pour la recherche | Robot ou réglage pour l'entraînement |
|---|---|---|
| Google | Googlebot, le robot habituel de Google Search | Google-Extended (sans effet sur la Recherche Google) |
| OpenAI | OAI-SearchBot | GPTBot |
| Anthropic | Claude-SearchBot | ClaudeBot |
| Perplexity | PerplexityBot | (PerplexityBot ne sert pas à l'entraînement) |

Ce que disent les documentations officielles :

- **Google** : [Google-Extended](https://developers.google.com/crawling/docs/google-extended) n'a pas d'effet sur votre présence ni sur votre classement dans Google Search. Pour sortir des réponses IA de la recherche Google, il existe un réglage dédié dans la Search Console, décrit dans [l'aide sur le contrôle de l'IA générative dans la Recherche](https://support.google.com/webmasters/answer/16908024?hl=fr). Google-Extended ne contrôle pas les AI Overviews (les résumés IA affichés en haut des résultats Google) ni le Mode IA. C'est ce réglage qui s'en charge.
- **OpenAI** : selon [sa page sur ses robots](https://developers.openai.com/api/docs/bots), un site qui bloque OAI-SearchBot n'apparaît pas dans les réponses de recherche d'OpenAI (au mieux comme simple lien). Vous pouvez autoriser OAI-SearchBot et bloquer GPTBot : ce sont deux réglages indépendants.
- **Anthropic** : [son centre d'aide](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) explique que bloquer Claude-SearchBot empêche l'indexation de vos pages pour sa recherche, ce qui peut réduire votre visibilité dans les réponses.
- **Perplexity** : [sa documentation](https://docs.perplexity.ai/guides/bots) recommande d'autoriser PerplexityBot pour apparaître dans ses résultats.
- **Microsoft** : Bing dit respecter robots.txt, et son outil pour webmasters montre quand vos pages sont citées dans les réponses IA de Microsoft.

Exemple concret (imaginé) : un couvreur a installé il y a longtemps un module « anti-robots » sur son site. Il bloque tout ce qui n'est pas Google. Il se demande pourquoi aucun assistant ne le cite. La réponse est dans son robots.txt.

### Et le fichier llms.txt ?

Le llms.txt est un fichier texte placé à la racine du site, qui résume votre activité pour les outils d'IA. Il vient d'une [proposition publiée en 2024](https://llmstxt.org/). Ce n'est pas un standard officiel.

Soyons honnêtes : Google dit que sa recherche n'utilise pas ce fichier, et qu'il n'aide ni ne nuit à votre visibilité dans Google. J'en ai un sur mon propre site, parce qu'il ne coûte presque rien et peut servir à d'autres outils. Mais si on vous le vend comme la clé du GEO, méfiez-vous.

## Votre plan en 6 étapes

Voici l'ordre que je conseille. Les deux premières étapes se font en général vite sur un petit site. Le reste demande un suivi régulier sur plusieurs mois.

1. **Vérifiez que vos pages sont indexées.** Dans la Search Console, regardez si vos pages importantes sont bien dans Google. Faites de même dans Bing Webmaster Tools.
2. **Ouvrez la porte aux bons robots.** Lisez votre robots.txt (votre-site.fr/robots.txt). Vérifiez que Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot et PerplexityBot ne sont pas bloqués. Dans la Search Console, vérifiez aussi le réglage « IA générative dans la Recherche ».
3. **Écrivez les réponses noir sur blanc.** Sur chaque page de service : ce que vous faites, pour qui, où, en combien de temps. Une question en sous-titre, la réponse juste en dessous.
4. **Alignez votre NAP partout.** Site, fiche Google, Bing Places, Facebook, annuaires. Même nom, même adresse, même téléphone.
5. **Ajoutez des données structurées propres** pour votre entreprise, identiques aux informations de votre fiche.
6. **Faites parler de vous, honnêtement.** Demandez un avis à tous vos clients, pas seulement aux plus contents. Inscrivez-vous dans les annuaires sérieux de votre métier. Participez à la vie locale. C'est l'étape la plus lente, et celle qu'on ne peut pas acheter.

Chaque étape sert aussi votre référencement Google classique. Si vous voulez un regard extérieur sur votre point de départ, un [audit SEO](/blog/audit-seo-guide-complet/) couvre déjà les étapes 1 et 2.

### Étapes 4 et 5 : soyez le même partout

Si votre enseigne, votre carte de visite et l'annuaire donnent trois adresses différentes, un client hésite. Un assistant IA aussi.

C'est ce qu'on appelle la cohérence NAP : Nom, Adresse, Téléphone. Ces trois informations doivent être écrites de la même façon partout.

Votre **fiche Google Business Profile** compte beaucoup pour une entreprise locale. Google explique que le classement local dépend de [la pertinence, de la distance et de la proéminence](https://support.google.com/business/answer/7091?hl=fr), et que les fiches aux informations complètes et exactes ont plus de chances d'apparaître. J'ai détaillé la méthode dans [mon guide pour apparaître sur Google Maps](/comment-apparaitre-sur-google-maps/). Côté Microsoft, Bing [conseille aussi aux commerces locaux](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) de tenir à jour leur fiche Bing Places.

Les **données structurées** sont un petit code invisible qui décrit votre entreprise aux moteurs : nom, adresse, horaires, services. Pour une entreprise locale, Google documente le type [LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business), avec deux informations obligatoires : le nom et l'adresse. Google précise que ce code n'est pas obligatoire pour ses réponses IA, mais il reste utile pour le SEO classique.

Si votre clientèle est surtout locale, ce volet rejoint [le SEO local](/services/seo-local/). Avec un artisan ou un commerçant, c'est souvent par là que je conseille de commencer.

## Mesurer votre visibilité dans les réponses IA

Les réponses des assistants changent d'une personne à l'autre : on ne peut pas tout mesurer. Voici trois façons de suivre l'évolution.

**Les tests à la main.** Notez cinq questions qu'un vrai client poserait. Par exemple : « Quel plombier pour une fuite urgente près de chez moi ? » Posez-les chaque mois aux mêmes assistants et notez dans un tableau si votre entreprise apparaît, et si les informations sont justes. Ce n'est pas scientifique, mais les tendances apparaissent.

**La Search Console et Bing Webmaster Tools.** Google indique, sur [sa page consacrée aux fonctionnalités d'IA](https://developers.google.com/search/docs/appearance/ai-features), que la Search Console propose un rapport de performances dédié à l'IA générative, pour les AI Overviews et le Mode IA. Chez Microsoft, Bing a lancé en février 2026, en aperçu public, [un rapport « AI Performance »](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) qui montre combien de fois vos pages sont citées comme source dans les réponses IA de Microsoft (Copilot, résumés de Bing). Les deux outils sont gratuits. Pour lire ce rapport Google et comprendre l'effet sur votre trafic, voyez [mon article sur les AI Overviews](/blog/ai-overviews-impact-petite-entreprise/).

**Google Analytics 4.** Dans le rapport sur l'acquisition de trafic, regardez la source des visites : les clics venus d'un assistant peuvent apparaître sous le nom de son site. Ce n'est pas toujours le cas : une partie des visites arrive sans source (« direct »). Le plus utile reste de savoir si ces visites deviennent des demandes de contact : pour cela, suivez l'envoi de votre formulaire comme un [événement clé dans GA4](https://support.google.com/analytics/answer/12946393?hl=fr).

## FAQ

### Faut-il absolument un fichier llms.txt ?

Non. Google dit que sa recherche ne l'utilise pas. Il passe après l'indexation, le robots.txt, le contenu et la cohérence de vos informations.

### Peut-on garantir d'être cité par un assistant IA ?

Non. Les réponses varient selon la question posée et la personne qui la pose. Personne ne peut vous promettre une place fixe dans ces réponses, et une offre qui le promet doit vous alerter.

### Dois-je bloquer les robots des IA ?

C'est votre choix. Vous pouvez bloquer les robots d'entraînement et laisser passer ceux de la recherche. En revanche, bloquer les robots de recherche revient à demander à ne pas être cité.

## L'essentiel à retenir

Le GEO, pour une petite entreprise, c'est d'abord du bon SEO : des pages indexées, des robots de recherche autorisés et des réponses claires écrites sur votre site. Ensuite vient la cohérence : le même nom, la même adresse et le même téléphone partout, une fiche Google complète et des avis réels. Le reste, comme le llms.txt, est secondaire.

Comptez plusieurs mois. Si vous voulez savoir où en est votre entreprise dans les réponses des assistants IA, découvrez [mon accompagnement GEO](/services/geo/).
