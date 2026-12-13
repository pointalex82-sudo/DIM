export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  features: string[];
  icon: string;
  order: number;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  client?: string | null;
  results?: string | null;
  coverImage: string;
  tags: string;
  order: number;
}

export const SITE_SETTINGS = {
  siteName: "Digital Influence Marketing",
  shortName: "DIM",
  phone: "+228 79652929 / +228 96065418",
  primaryPhone: "+228 79652929",
  secondaryPhone: "+228 96065418",
  whatsapp: "+22896065418",
  whatsappDigits: "22896065418",
  email: "dimagncy82@gmail.com",
  instagram:
    "https://www.instagram.com/digital_influence_marketing?avpt=MWo2eHhkM3lwaDhuZw%3D%3D&utm_source=qr",
  linkedin:
    "https://www.linkedin.com/search/results/all/?keywords=Digital+Influence+Marketing&origin=ENTITY_SEARCH_HOME_HISTORY&heroEntityKey=urn%3Ali%3Aorganization%3A104371777&position=0&lipi=urn%3Ali%3Apage%3Ad_flagship3_company_about%3BSmglHhLLSeCBJihVNrBC2w%3D%3D",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "landing-page-de-conversion",
    title: "Landing Page de Conversion",
    category: "Création & Dév Web",
    shortDesc: "Capturer · Convertir",
    fullDesc: "Capturer des prospects qualifiés et convertir chaque clic.",
    benefits: [
      "Taux de conversion optimisé",
      "Chargement ultra-rapide",
      "Parcours 1 clic vers l'action",
      "Prête pour vos campagnes Ads",
    ],
    features: [
      "Design orienté conversion",
      "Intégration Pixel & tracking",
      "Formulaire + lien WhatsApp direct",
      "100% responsive mobile",
    ],
    icon: "Target",
    order: 1,
  },
  {
    id: "srv-2",
    slug: "systeme-complet-acquisition-client",
    title: "Système Complet d’Acquisition Client",
    category: "Marketing & Acquisition",
    shortDesc: "Trafic · Tunnel · Ventes",
    fullDesc: "De la publicité jusqu'à la signature client automatisée.",
    benefits: [
      "Flux continu de clients",
      "Suivi prospect automatisé",
      "Rentabilité mesurable",
      "Écosystème clé en main",
    ],
    features: [
      "Publicité ciblée Meta / Google",
      "Landing page & tunnel complet",
      "Capture & relance WhatsApp / Email",
      "Tableau de suivi des leads",
    ],
    icon: "TrendingUp",
    order: 2,
  },
  {
    id: "srv-3",
    slug: "systeme-acquisition",
    title: "Système d’Acquisition",
    category: "Marketing & Acquisition",
    shortDesc: "Leads qualifiés en continu",
    fullDesc: "Attirer et qualifier vos prospects chaque jour.",
    benefits: [
      "Prospects ciblés chaque semaine",
      "Coût d'acquisition maîtrisé",
      "Processus reproductible",
    ],
    features: [
      "Stratégie d'audience précise",
      "Création de visuels & accroches",
      "Tunnel de qualification",
      "Optimisation continue",
    ],
    icon: "Filter",
    order: 3,
  },
  {
    id: "srv-4",
    slug: "creation-sites-web-professionnels",
    title: "Création de sites web professionnels",
    category: "Création & Dév Web",
    shortDesc: "Image · Crédibilité · Performance",
    fullDesc: "Un site moderne pensé pour convaincre et vendre.",
    benefits: [
      "Image premium immédiate",
      "Navigation fluide mobile & PC",
      "Optimisé SEO Google",
      "Administration simple",
    ],
    features: [
      "Design sur-mesure à votre image",
      "Architecture rapide & sécurisée",
      "Formulaires & WhatsApp intégrés",
      "Référencement naturel inclus",
    ],
    icon: "Globe",
    order: 4,
  },
  {
    id: "srv-5",
    slug: "creation-sites-vitrines",
    title: "Création de sites vitrines",
    category: "Création & Dév Web",
    shortDesc: "Présence · Autorité digitale",
    fullDesc: "Présentez votre activité clairement et générez des contacts.",
    benefits: [
      "Crédibilité renforcée",
      "Accessible 24h/24 sur mobile",
      "Prise de contact en 1 clic",
    ],
    features: [
      "Pages essentielles sur-mesure",
      "Design épuré & responsive",
      "Contact direct & WhatsApp",
      "Structure SEO propre",
    ],
    icon: "Globe",
    order: 5,
  },
  {
    id: "srv-6",
    slug: "solutions-web-sur-mesure",
    title: "Développement de solutions web personnalisées",
    category: "Création & Dév Web",
    shortDesc: "Apps · Portails sur-mesure",
    fullDesc: "Plateformes métiers, portails clients et outils dédiés.",
    benefits: [
      "Adapté à vos règles métiers",
      "Gain de temps opérationnel",
      "Architecture évolutive",
    ],
    features: [
      "Applications React / Next.js",
      "Espaces membres & administration",
      "Base de données & API sécurisées",
      "Automatisations sur-mesure",
    ],
    icon: "Code",
    order: 6,
  },
  {
    id: "srv-7",
    slug: "creation-boutiques-en-ligne",
    title: "Boutiques en Ligne & E-commerce",
    category: "Création & Dév Web",
    shortDesc: "Catalogue · Paiement · Vente",
    fullDesc: "Vendez vos produits en ligne sans friction.",
    benefits: [
      "Achat rapide sur mobile",
      "Gestion simple des commandes",
      "Paiement sécurisé",
    ],
    features: [
      "Catalogue filtrable",
      "Checkout optimisé",
      "Tableau de suivi des ventes",
    ],
    icon: "ShoppingBag",
    order: 7,
  },
  {
    id: "srv-8",
    slug: "facebook-ads-publicite-digitale",
    title: "Facebook Ads & Publicité",
    category: "Marketing & Acquisition",
    shortDesc: "Ciblage · ROAS · Croissance",
    fullDesc: "Campagnes Meta Ads calibrées pour générer des ventes.",
    benefits: [
      "Visibilité immédiate",
      "Ciblage client précis",
      "Budget optimisé",
    ],
    features: [
      "Configuration Pixel & CAPI",
      "Créatives & copywriting",
      "Retargeting & suivi ROAS",
    ],
    icon: "TrendingUp",
    order: 8,
  },
  {
    id: "srv-9",
    slug: "solutions-vente-paiement",
    title: "Systèmes de Vente & Paiement",
    category: "Vente & Paiement",
    shortDesc: "Encaissement · Facturation",
    fullDesc: "Intégrez vos paiements mobiles et cartes bancaires.",
    benefits: [
      "Paiement fluide & sécurisé",
      "Zéro friction à l'achat",
      "Suivi automatisé",
    ],
    features: [
      "Mobile Money, cartes & Stripe",
      "Factures automatiques",
      "Paiements uniques ou récurrents",
    ],
    icon: "CreditCard",
    order: 9,
  },
  {
    id: "srv-10",
    slug: "automatisation-processus-commerciaux",
    title: "Automatisation Commerciale",
    category: "Vente & Paiement",
    shortDesc: "CRM · Relances · Gain de temps",
    fullDesc: "Connectez formulaires, CRM et WhatsApp automatiquement.",
    benefits: [
      "Réponse instantanée",
      "Zéro prospect oublié",
      "Productivité décuplée",
    ],
    features: [
      "Alertes WhatsApp & Email",
      "Synchronisation CRM",
      "Relances intelligentes",
    ],
    icon: "Zap",
    order: 10,
  },
  {
    id: "srv-11",
    slug: "community-management-reseaux-sociaux",
    title: "Community Management",
    category: "Communication & Contenu",
    shortDesc: "Réseaux · Engagement · Marque",
    fullDesc: "Animez et développez votre communauté chaque semaine.",
    benefits: [
      "Présence régulière",
      "Audience engagée",
      "Image maîtrisée",
    ],
    features: [
      "Calendrier éditorial",
      "Publications & modération",
      "Suivi des performances",
    ],
    icon: "MessageSquare",
    order: 11,
  },
  {
    id: "srv-12",
    slug: "production-audiovisuelle-montage-video",
    title: "Montage Vidéo & Reels",
    category: "Communication & Contenu",
    shortDesc: "Formats courts · Rétention",
    fullDesc: "Vidéos rythmées et sous-titrées pour capter l'attention.",
    benefits: [
      "Rétention maximale",
      "Format viral Reels & TikTok",
      "Sous-titres dynamiques",
    ],
    features: [
      "Montage rythmé",
      "Habillage à votre image",
      "Sound design inclus",
    ],
    icon: "Video",
    order: 12,
  },
  {
    id: "srv-13",
    slug: "identite-visuelle-charte-graphique",
    title: "Design & Identité Visuelle",
    category: "Design & Identité",
    shortDesc: "Logo · Charte · Supports",
    fullDesc: "Une image de marque forte et immédiatement reconnaissable.",
    benefits: [
      "Différenciation claire",
      "Cohérence multi-supports",
      "Positionnement premium",
    ],
    features: [
      "Logo & déclinaisons",
      "Palette & typographies",
      "Visuels réseaux sociaux",
    ],
    icon: "Palette",
    order: 13,
  },
  {
    id: "srv-14",
    slug: "coaching-facebook-ads-acquisition",
    title: "Coaching Facebook Ads",
    category: "Coaching & Accompagnement",
    shortDesc: "Campagnes rentables · ROAS",
    fullDesc: "Pilotez vos publicités Meta de manière autonome et rentable.",
    benefits: [
      "Autonomie complète",
      "Maîtrise du Business Manager",
      "Budget rentabilisé",
    ],
    features: [
      "Sessions 1-on-1 en direct",
      "Audit de vos campagnes",
      "Plan d'action sur-mesure",
    ],
    icon: "ads",
    order: 14,
  },
  {
    id: "srv-15",
    slug: "coaching-audit-scaling-ads",
    title: "Audit & Scaling Publicitaire",
    category: "Coaching & Accompagnement",
    shortDesc: "Ciblage · Optimisation · Scaling",
    fullDesc: "Passez vos campagnes publicitaires au niveau supérieur.",
    benefits: [
      "Réduction du coût par lead",
      "Stratégie de scaling claire",
      "Lecture précise des chiffres",
    ],
    features: [
      "Analyse en direct de vos comptes",
      "Structure de tests créatifs",
      "Suivi personnalisé",
    ],
    icon: "ads",
    order: 15,
  },
  {
    id: "srv-16",
    slug: "coaching-intelligence-artificielle",
    title: "Intégration de l’IA en Entreprise",
    category: "Coaching & Accompagnement",
    shortDesc: "Workflows IA · Productivité",
    fullDesc: "Intégrez l'intelligence artificielle dans vos opérations quotidiennes.",
    benefits: [
      "Exécution 3x plus rapide",
      "Processus modernisés",
      "Avantage concurrentiel immédiat",
    ],
    features: [
      "Sélection des outils IA adaptés",
      "Mise en place de workflows concrets",
      "Pratique sur vos cas réels",
    ],
    icon: "ia",
    order: 16,
  },
  {
    id: "srv-17",
    slug: "coaching-prompt-engineering-ia",
    title: "Accompagnement Prompt & IA Métier",
    category: "Coaching & Accompagnement",
    shortDesc: "ChatGPT · Automatisation IA",
    fullDesc: "Maîtrisez l'IA générative pour rédiger, vendre et automatiser.",
    benefits: [
      "Résultats précis dès le 1er prompt",
      "Gain de temps quotidien",
      "Autonomie d'équipe",
    ],
    features: [
      "Bibliothèque de prompts métiers",
      "Assistants IA personnalisés",
      "Exercices pratiques en direct",
    ],
    icon: "ia",
    order: 17,
  },
  {
    id: "srv-18",
    slug: "coaching-creation-assistee-ia",
    title: "Création de Contenu & Visuels par IA",
    category: "Coaching & Accompagnement",
    shortDesc: "Contenus IA · Visuels · Rapidité",
    fullDesc: "Produisez visuels, textes et scripts grâce aux outils IA.",
    benefits: [
      "Production continue sans blocage",
      "Qualité visuelle constante",
      "Coûts de création réduits",
    ],
    features: [
      "Outils IA texte, image & vidéo",
      "Workflow de création rapide",
      "Templates réutilisables",
    ],
    icon: "ia",
    order: 18,
  },
  {
    id: "srv-19",
    slug: "coaching-maitrise-outils-numeriques",
    title: "Maîtrise des Outils Numériques",
    category: "Coaching & Accompagnement",
    shortDesc: "Web · CRM · Autonomie",
    fullDesc: "Prenez en main vos plateformes digitales sans stress technique.",
    benefits: [
      "Zéro blocage technique",
      "Contrôle total de vos accès",
      "Méthode simple et pratique",
    ],
    features: [
      "Pratique sur vos propres outils",
      "CRM, hébergement & collaboration",
      "Fiches récapitulatives",
    ],
    icon: "outils",
    order: 19,
  },
  {
    id: "srv-20",
    slug: "coaching-automatisation-outils",
    title: "Systèmes & Automatisation",
    category: "Coaching & Accompagnement",
    shortDesc: "WhatsApp · Process · Suivi",
    fullDesc: "Structurez vos outils pour suivre chaque prospect facilement.",
    benefits: [
      "Organisation commerciale fluide",
      "Moins de tâches répétitives",
      "Suivi client rigoureux",
    ],
    features: [
      "Connexion formulaires & WhatsApp",
      "Mise en place d'un suivi CRM",
      "Coaching pas à pas",
    ],
    icon: "outils",
    order: 20,
  },
  {
    id: "srv-21",
    slug: "coaching-creation-contenu",
    title: "Coaching Création de Contenu",
    category: "Coaching & Accompagnement",
    shortDesc: "Réseaux · Ligne éditoriale",
    fullDesc: "Créez des contenus qui attirent et convertissent votre audience.",
    benefits: [
      "Idées claires chaque semaine",
      "Positionnement d'expert",
      "Meilleur engagement",
    ],
    features: [
      "Structure de posts vendeurs",
      "Calendrier de publication",
      "Retours directs sur vos contenus",
    ],
    icon: "contenu",
    order: 21,
  },
  {
    id: "srv-22",
    slug: "coaching-video-courte-visibilite",
    title: "Formats Courts & Visibilité",
    category: "Coaching & Accompagnement",
    shortDesc: "Reels · TikTok · Impact",
    fullDesc: "Maîtrisez la vidéo courte pour exploser votre portée organique.",
    benefits: [
      "Aisance face caméra",
      "Hooks qui retiennent l'attention",
      "Portée décuplée",
    ],
    features: [
      "Scripts courts efficaces",
      "Tournage smartphone pro",
      "Rythme & montage mobile",
    ],
    icon: "contenu",
    order: 22,
  },
];

// Prêt à accueillir les vraies réalisations DIM
export const PORTFOLIO: PortfolioItem[] = [];

