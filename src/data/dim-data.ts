export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: "Web" | "Acquisition" | "Coaching";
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

// ── LES 6 SERVICES CLÉS (ZERO SURCHARGE, ON SE RETROUVE EN 2 SECONDES) ──
export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "landing-page-de-conversion",
    title: "Landing Page de Conversion",
    category: "Acquisition",
    shortDesc: "Capturer · Convertir",
    fullDesc: "Capturer des prospects et convertir chaque clic.",
    benefits: [
      "Taux de conversion optimisé",
      "Chargement ultra-rapide",
      "Prête pour vos campagnes Ads",
    ],
    features: [
      "Design orienté action",
      "Pixel & tracking intégrés",
      "Formulaire + WhatsApp direct",
    ],
    icon: "Target",
    order: 1,
  },
  {
    id: "srv-2",
    slug: "systeme-complet-acquisition-client",
    title: "Système Complet d’Acquisition Client",
    category: "Acquisition",
    shortDesc: "Trafic · Tunnel · Ventes",
    fullDesc: "De la publicité jusqu’à la signature client.",
    benefits: [
      "Flux continu de clients",
      "Suivi prospect automatisé",
      "Rentabilité mesurable",
    ],
    features: [
      "Publicité ciblée Meta / Google",
      "Landing page & tunnel",
      "Capture WhatsApp / Mail",
    ],
    icon: "TrendingUp",
    order: 2,
  },
  {
    id: "srv-3",
    slug: "systeme-acquisition",
    title: "Système d’Acquisition",
    category: "Acquisition",
    shortDesc: "Leads qualifiés en continu",
    fullDesc: "Attirer et qualifier vos prospects chaque jour.",
    benefits: [
      "Prospects qualifiés",
      "Coût par lead maîtrisé",
      "Processus reproductible",
    ],
    features: [
      "Ciblage précis",
      "Créatives & accroches",
      "Optimisation continue",
    ],
    icon: "Filter",
    order: 3,
  },
  {
    id: "srv-4",
    slug: "creation-sites-web-professionnels",
    title: "Création de sites web professionnels",
    category: "Web",
    shortDesc: "Image · Performance",
    fullDesc: "Un site pensé pour convaincre et vendre.",
    benefits: [
      "Image premium immédiate",
      "Fluide mobile & PC",
      "Optimisé SEO Google",
    ],
    features: [
      "Design sur-mesure",
      "Architecture rapide & sécurisée",
      "WhatsApp & fiche PDF intégrés",
    ],
    icon: "Globe",
    order: 4,
  },
  {
    id: "srv-5",
    slug: "creation-sites-vitrines",
    title: "Création de sites vitrines",
    category: "Web",
    shortDesc: "Présence · Crédibilité",
    fullDesc: "Présenter votre activité et générer des contacts.",
    benefits: [
      "Autorité renforcée",
      "Accessible 24h/24 sur mobile",
      "Contact en 1 clic",
    ],
    features: [
      "Pages essentielles sur-mesure",
      "Design épuré & responsive",
      "Contact direct & WhatsApp",
    ],
    icon: "Globe",
    order: 5,
  },
  {
    id: "srv-6",
    slug: "solutions-web-sur-mesure",
    title: "Développement de solutions web personnalisées",
    category: "Web",
    shortDesc: "Apps · Portails sur-mesure",
    fullDesc: "Plateformes métiers et outils dédiés.",
    benefits: [
      "Adapté à vos règles métiers",
      "Gain de temps",
      "Architecture évolutive",
    ],
    features: [
      "Applications React / Next.js",
      "Portails & automatisations",
      "API sécurisées",
    ],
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
    shortDesc: "Campagnes · ROAS",
    fullDesc: "Piloter vos publicités Meta avec rentabilité.",
    benefits: ["Autonomie complète", "Maîtrise ciblage", "Budget optimisé"],
    features: ["Sessions 1-on-1", "Audit campagnes", "Plan d’action"],
    icon: "ads",
    order: 7,
  },
  {
    id: "coach-2",
    slug: "audit-scaling-publicitaire",
    title: "Audit & Scaling Publicitaire",
    category: "Coaching",
    shortDesc: "Optimisation · Scaling",
    fullDesc: "Passer vos publicités au niveau supérieur.",
    benefits: ["Coût par lead réduit", "Scaling clair", "Chiffres maîtrisés"],
    features: ["Analyse en direct", "Tests créatifs", "Suivi personnalisé"],
    icon: "ads",
    order: 8,
  },
  {
    id: "coach-3",
    slug: "integration-ia-entreprise",
    title: "Intégration de l’IA en Entreprise",
    category: "Coaching",
    shortDesc: "Workflows IA · Vitesse",
    fullDesc: "Intégrer l’IA dans vos opérations quotidiennes.",
    benefits: ["Exécution 3x plus rapide", "Processus modernisés", "Avantage immédiat"],
    features: ["Outils IA adaptés", "Workflows concrets", "Cas réels"],
    icon: "ia",
    order: 9,
  },
  {
    id: "coach-4",
    slug: "prompt-engineering-ia",
    title: "Prompt & Assistants IA Métier",
    category: "Coaching",
    shortDesc: "ChatGPT · Automatisation",
    fullDesc: "Exploiter l’IA générative pour vendre et produire.",
    benefits: ["Résultats précis", "Gain de temps", "Autonomie d’équipe"],
    features: ["Prompts métiers", "Assistants sur-mesure", "Pratique en direct"],
    icon: "ia",
    order: 10,
  },
  {
    id: "coach-5",
    slug: "creation-assistee-par-ia",
    title: "Création de Contenu par IA",
    category: "Coaching",
    shortDesc: "Visuels · Scripts · IA",
    fullDesc: "Produire visuels et contenus grâce à l’IA.",
    benefits: ["Production continue", "Qualité constante", "Coûts réduits"],
    features: ["IA texte, image & vidéo", "Workflow rapide", "Templates"],
    icon: "ia",
    order: 11,
  },
  {
    id: "coach-6",
    slug: "maitrise-outils-numeriques",
    title: "Maîtrise des Outils Numériques",
    category: "Coaching",
    shortDesc: "Web · CRM · Autonomie",
    fullDesc: "Piloter vos outils digitaux sans blocage.",
    benefits: ["Zéro blocage technique", "Contrôle total", "Méthode simple"],
    features: ["Pratique sur vos outils", "CRM & organisation", "Fiches pratiques"],
    icon: "outils",
    order: 12,
  },
  {
    id: "coach-7",
    slug: "automatisation-suivi-client",
    title: "Systèmes & Automatisation",
    category: "Coaching",
    shortDesc: "WhatsApp · Suivi",
    fullDesc: "Connecter vos formulaires et WhatsApp.",
    benefits: ["Réponse rapide", "Moins de tâches manuelles", "Suivi client"],
    features: ["Connexions outils", "Suivi prospects", "Coaching pas à pas"],
    icon: "outils",
    order: 13,
  },
  {
    id: "coach-8",
    slug: "coaching-creation-contenu",
    title: "Création de Contenu & Vidéo",
    category: "Coaching",
    shortDesc: "Réseaux · Reels · Impact",
    fullDesc: "Créer des formats courts qui attirent.",
    benefits: ["Ligne claire", "Portée accrue", "Aisance caméra"],
    features: ["Scripts courts", "Calendrier", "Retours directs"],
    icon: "contenu",
    order: 14,
  },
];

export const SERVICES: ServiceItem[] = [...CORE_SERVICES, ...COACHING_SERVICES];

export const PORTFOLIO: PortfolioItem[] = [];
