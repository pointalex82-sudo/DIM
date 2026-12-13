export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: "Web" | "Acquisition" | "Coaching";
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  features: string[];
  image: string;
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

// ── LES 6 SERVICES ESSENTIELS (CLAIRS, DIRECTS, SANS SURCHARGE) ──
export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "landing-page-de-conversion",
    title: "Landing Page de Conversion",
    category: "Acquisition",
    shortDesc: "Capturer · Convertir",
    fullDesc: "Une page dédiée pour transformer chaque visiteur en prospect.",
    benefits: [
      "Taux de conversion optimisé",
      "Chargement instantané sur mobile",
      "Prête pour vos campagnes publicitaires",
    ],
    features: [
      "Design épuré orienté action",
      "Pixel Meta & tracking intégrés",
      "Formulaire + WhatsApp direct",
    ],
    image: "/images/service-acquisition.jpg",
    icon: "Target",
    order: 1,
  },
  {
    id: "srv-2",
    slug: "systeme-complet-acquisition-client",
    title: "Système Complet d’Acquisition Client",
    category: "Acquisition",
    shortDesc: "Publicité · Tunnel · Ventes",
    fullDesc: "Tout l’écosystème pour attirer, qualifier et signer vos clients.",
    benefits: [
      "Flux régulier de nouveaux clients",
      "Suivi prospect automatisé",
      "Rentabilité mesurable",
    ],
    features: [
      "Campagnes publicitaires ciblées",
      "Landing page & tunnel de vente",
      "Capture et suivi WhatsApp / Mail",
    ],
    image: "/images/service-acquisition.jpg",
    icon: "TrendingUp",
    order: 2,
  },
  {
    id: "srv-3",
    slug: "systeme-acquisition",
    title: "Système d’Acquisition",
    category: "Acquisition",
    shortDesc: "Leads qualifiés en continu",
    fullDesc: "Attirer et qualifier vos futurs clients chaque semaine.",
    benefits: [
      "Prospects qualifiés en continu",
      "Coût par lead maîtrisé",
      "Méthode claire et reproductible",
    ],
    features: [
      "Ciblage d’audience précis",
      "Créatives & messages percutants",
      "Optimisation continue des campagnes",
    ],
    image: "/images/service-acquisition.jpg",
    icon: "Filter",
    order: 3,
  },
  {
    id: "srv-4",
    slug: "creation-sites-web-professionnels",
    title: "Création de sites web professionnels",
    category: "Web",
    shortDesc: "Image · Crédibilité · Performance",
    fullDesc: "Un site haut de gamme pensé pour asseoir votre autorité.",
    benefits: [
      "Image premium dès la première seconde",
      "Expérience fluide sur téléphone et PC",
      "Optimisé pour Google (SEO)",
    ],
    features: [
      "Design sur-mesure à votre image",
      "Architecture rapide et sécurisée",
      "Prise de contact 1 clic & WhatsApp",
    ],
    image: "/images/service-web.jpg",
    icon: "Globe",
    order: 4,
  },
  {
    id: "srv-5",
    slug: "creation-sites-vitrines",
    title: "Création de sites vitrines",
    category: "Web",
    shortDesc: "Présence · Autorité digitale",
    fullDesc: "Présenter clairement votre activité et recevoir des demandes.",
    benefits: [
      "Crédibilité immédiate",
      "Accessible 24h/24 sur mobile",
      "Navigation simple et directe",
    ],
    features: [
      "Pages essentielles sur-mesure",
      "Responsive mobile soigné",
      "Contact direct & WhatsApp",
    ],
    image: "/images/service-web.jpg",
    icon: "Globe",
    order: 5,
  },
  {
    id: "srv-6",
    slug: "solutions-web-sur-mesure",
    title: "Développement de solutions web personnalisées",
    category: "Web",
    shortDesc: "Apps · Portails sur-mesure",
    fullDesc: "Des plateformes web conçues exactement pour vos besoins métiers.",
    benefits: [
      "Adapté à votre fonctionnement",
      "Gain de temps opérationnel",
      "Évolutif et sécurisé",
    ],
    features: [
      "Applications React & Next.js",
      "Portails clients & automatisations",
      "Intégrations API sur-mesure",
    ],
    image: "/images/service-web.jpg",
    icon: "Code",
    order: 6,
  },
];

// ── COACHING REGROUPÉ PAR THÈME (POUR /coaching) ──
export const COACHING_SERVICES: ServiceItem[] = [
  {
    id: "coach-1",
    slug: "coaching-facebook-ads",
    title: "Coaching Facebook Ads",
    category: "Coaching",
    shortDesc: "Campagnes rentables · ROAS",
    fullDesc: "Piloter vos publicités Meta avec méthode et autonomie.",
    benefits: ["Autonomie complète", "Maîtrise du ciblage", "Budget optimisé"],
    features: ["Sessions 1-on-1 en direct", "Audit de vos campagnes", "Plan d’action concret"],
    image: "/images/service-coaching.jpg",
    icon: "ads",
    order: 7,
  },
  {
    id: "coach-2",
    slug: "audit-scaling-publicitaire",
    title: "Audit & Scaling Publicitaire",
    category: "Coaching",
    shortDesc: "Optimisation · Rentabilité",
    fullDesc: "Passer vos campagnes publicitaires au niveau supérieur.",
    benefits: ["Coût par lead réduit", "Lecture claire des chiffres", "Stratégie de scaling"],
    features: ["Analyse en direct", "Tests créatifs", "Suivi personnalisé"],
    image: "/images/service-coaching.jpg",
    icon: "ads",
    order: 8,
  },
  {
    id: "coach-3",
    slug: "integration-ia-entreprise",
    title: "Intégration de l’IA en Entreprise",
    category: "Coaching",
    shortDesc: "Workflows IA · Productivité",
    fullDesc: "Intégrer l’intelligence artificielle dans votre travail quotidien.",
    benefits: ["Exécution 3x plus rapide", "Processus modernisés", "Avantage immédiat"],
    features: ["Outils IA adaptés", "Workflows concrets", "Pratique sur vos cas réels"],
    image: "/images/service-coaching.jpg",
    icon: "ia",
    order: 9,
  },
  {
    id: "coach-4",
    slug: "prompt-engineering-ia",
    title: "Prompt & Assistants IA Métier",
    category: "Coaching",
    shortDesc: "ChatGPT · Automatisation IA",
    fullDesc: "Maîtriser l’IA générative pour rédiger, vendre et automatiser.",
    benefits: ["Résultats précis dès le 1er prompt", "Gain de temps quotidien", "Autonomie d’équipe"],
    features: ["Prompts métiers", "Assistants personnalisés", "Exercices en direct"],
    image: "/images/service-coaching.jpg",
    icon: "ia",
    order: 10,
  },
  {
    id: "coach-5",
    slug: "creation-assistee-par-ia",
    title: "Création de Contenu par IA",
    category: "Coaching",
    shortDesc: "Visuels · Scripts · Rapidité",
    fullDesc: "Produire visuels et contenus rapidement grâce à l’IA.",
    benefits: ["Production régulière", "Qualité constante", "Coûts réduits"],
    features: ["Outils texte, image & vidéo", "Workflow rapide", "Modèles réutilisables"],
    image: "/images/service-coaching.jpg",
    icon: "ia",
    order: 11,
  },
  {
    id: "coach-6",
    slug: "maitrise-outils-numeriques",
    title: "Maîtrise des Outils Numériques",
    category: "Coaching",
    shortDesc: "Web · CRM · Autonomie",
    fullDesc: "Gérer vos plateformes digitales simplement et sans blocage.",
    benefits: ["Zéro blocage technique", "Contrôle de vos accès", "Méthode simple"],
    features: ["Pratique sur vos outils", "CRM & organisation", "Fiches récapitulatives"],
    image: "/images/service-coaching.jpg",
    icon: "outils",
    order: 12,
  },
  {
    id: "coach-7",
    slug: "automatisation-suivi-client",
    title: "Systèmes & Automatisation",
    category: "Coaching",
    shortDesc: "WhatsApp · Suivi · Process",
    fullDesc: "Connecter vos formulaires et WhatsApp pour suivre chaque prospect.",
    benefits: ["Suivi rigoureux", "Moins de tâches répétitives", "Réponse rapide"],
    features: ["Connexions outils", "Suivi prospects", "Accompagnement pas à pas"],
    image: "/images/service-coaching.jpg",
    icon: "outils",
    order: 13,
  },
  {
    id: "coach-8",
    slug: "coaching-creation-contenu",
    title: "Création de Contenu & Vidéo",
    category: "Coaching",
    shortDesc: "Réseaux · Reels · Impact",
    fullDesc: "Créer des contenus courts qui attirent et convertissent.",
    benefits: ["Ligne éditoriale claire", "Portée organique accrue", "Aisance caméra"],
    features: ["Scripts courts", "Calendrier éditorial", "Retours personnalisés"],
    image: "/images/service-coaching.jpg",
    icon: "contenu",
    order: 14,
  },
];

export const SERVICES: ServiceItem[] = [...CORE_SERVICES, ...COACHING_SERVICES];

// Prêt à accueillir les vraies réalisations DIM
export const PORTFOLIO: PortfolioItem[] = [];
