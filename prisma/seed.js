const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // 1. Admin User
  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: "admin@digitalinfluencemarketing.com" },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("admin_dim_2026_secure!", 10);
    await prisma.adminUser.create({
      data: {
        email: "admin@digitalinfluencemarketing.com",
        name: "Directeur DIM",
        passwordHash,
      },
    });
    console.log("Admin user created.");
  }

  // 2. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {
      phone: "+228 79652929 / +228 96065418",
      whatsapp: "+22896065418",
      email: "dimagncy82@gmail.com",
      address: "",
    },
    create: {
      id: "default",
      siteName: "Digital Influence Marketing",
      phone: "+228 79652929 / +228 96065418",
      whatsapp: "+22896065418",
      email: "dimagncy82@gmail.com",
      address: "",
      socialLinks: JSON.stringify({
        facebook: "https://facebook.com/digitalinfluencemarketing",
        instagram: "https://instagram.com/digitalinfluencemarketing",
        linkedin: "https://linkedin.com/company/digital-influence-marketing",
        tiktok: "https://tiktok.com/@digitalinfluencemarketing",
      }),
      heroTitle: "CRÉER. ACQUÉRIR. DOMINER.",
      heroSubtitle: "WEB · ADS · VENTE · IA",
    },
  });

  // 3. Services Catalogue — Bien organisé, 1-3 mots · 1 info · 1 message · 1 clic
  const services = [
    // ── PRESTATIONS PHARES DEMANDÉES ──
    {
      slug: "landing-page-de-conversion",
      title: "Landing Page de Conversion",
      category: "Création & Dév Web",
      shortDesc: "Capturer · Convertir",
      fullDesc: "Capturer des prospects qualifiés et convertir chaque clic.",
      benefits: JSON.stringify([
        "Taux de conversion optimisé",
        "Chargement ultra-rapide",
        "Parcours 1 clic vers l'action",
        "Prête pour vos campagnes Ads",
      ]),
      features: JSON.stringify([
        "Design orienté conversion",
        "Intégration Pixel & tracking",
        "Formulaire + lien WhatsApp direct",
        "100% responsive mobile",
      ]),
      icon: "Target",
      order: 1,
    },
    {
      slug: "systeme-complet-acquisition-client",
      title: "Système Complet d’Acquisition Client",
      category: "Marketing & Acquisition",
      shortDesc: "Trafic · Tunnel · Ventes",
      fullDesc: "De la publicité jusqu'à la signature client automatisée.",
      benefits: JSON.stringify([
        "Flux continu de clients",
        "Suivi prospect automatisé",
        "Rentabilité mesurable",
        "Écosystème clé en main",
      ]),
      features: JSON.stringify([
        "Publicité ciblée Meta / Google",
        "Landing page & tunnel complet",
        "Capture & relance WhatsApp / Email",
        "Tableau de suivi des leads",
      ]),
      icon: "TrendingUp",
      order: 2,
    },
    {
      slug: "systeme-acquisition",
      title: "Système d’Acquisition",
      category: "Marketing & Acquisition",
      shortDesc: "Leads qualifiés en continu",
      fullDesc: "Attirer et qualifier vos prospects chaque jour.",
      benefits: JSON.stringify([
        "Prospects ciblés chaque semaine",
        "Coût d'acquisition maîtrisé",
        "Processus reproductible",
      ]),
      features: JSON.stringify([
        "Stratégie d'audience précise",
        "Création de visuels & accroches",
        "Tunnel de qualification",
        "Optimisation continue",
      ]),
      icon: "Filter",
      order: 3,
    },
    {
      slug: "creation-sites-web-professionnels",
      title: "Création de sites web professionnels",
      category: "Création & Dév Web",
      shortDesc: "Image · Crédibilité · Performance",
      fullDesc: "Un site moderne pensé pour convaincre et vendre.",
      benefits: JSON.stringify([
        "Image premium immédiate",
        "Navigation fluide mobile & PC",
        "Optimisé SEO Google",
        "Administration simple",
      ]),
      features: JSON.stringify([
        "Design sur-mesure à votre image",
        "Architecture rapide & sécurisée",
        "Formulaires & WhatsApp intégrés",
        "Référencement naturel inclus",
      ]),
      icon: "Globe",
      order: 4,
    },
    {
      slug: "creation-sites-vitrines",
      title: "Création de sites vitrines",
      category: "Création & Dév Web",
      shortDesc: "Présence · Autorité digitale",
      fullDesc: "Présentez votre activité clairement et générez des contacts.",
      benefits: JSON.stringify([
        "Crédibilité renforcée",
        "Accessible 24h/24 sur mobile",
        "Prise de contact en 1 clic",
      ]),
      features: JSON.stringify([
        "Pages essentielles sur-mesure",
        "Design épuré & responsive",
        "Contact direct & WhatsApp",
        "Structure SEO propre",
      ]),
      icon: "Globe",
      order: 5,
    },
    {
      slug: "solutions-web-sur-mesure",
      title: "Développement de solutions web personnalisées",
      category: "Création & Dév Web",
      shortDesc: "Apps · Portails sur-mesure",
      fullDesc: "Plateformes métiers, portails clients et outils dédiés.",
      benefits: JSON.stringify([
        "Adapté à vos règles métiers",
        "Gain de temps opérationnel",
        "Architecture évolutive",
      ]),
      features: JSON.stringify([
        "Applications React / Next.js",
        "Espaces membres & administration",
        "Base de données & API sécurisées",
        "Automatisations sur-mesure",
      ]),
      icon: "Code",
      order: 6,
    },

    // ── PRESTATIONS COMPLÉMENTAIRES ──
    {
      slug: "creation-boutiques-en-ligne",
      title: "Boutiques en Ligne & E-commerce",
      category: "Création & Dév Web",
      shortDesc: "Catalogue · Paiement · Vente",
      fullDesc: "Vendez vos produits en ligne sans friction.",
      benefits: JSON.stringify([
        "Achat rapide sur mobile",
        "Gestion simple des commandes",
        "Paiement sécurisé",
      ]),
      features: JSON.stringify([
        "Catalogue filtrable",
        "Checkout optimisé",
        "Tableau de suivi des ventes",
      ]),
      icon: "ShoppingBag",
      order: 7,
    },
    {
      slug: "facebook-ads-publicite-digitale",
      title: "Facebook Ads & Publicité",
      category: "Marketing & Acquisition",
      shortDesc: "Ciblage · ROAS · Croissance",
      fullDesc: "Campagnes Meta Ads calibrées pour générer des ventes.",
      benefits: JSON.stringify([
        "Visibilité immédiate",
        "Ciblage client précis",
        "Budget optimisé",
      ]),
      features: JSON.stringify([
        "Configuration Pixel & CAPI",
        "Créatives & copywriting",
        "Retargeting & suivi ROAS",
      ]),
      icon: "TrendingUp",
      order: 8,
    },
    {
      slug: "solutions-vente-paiement",
      title: "Systèmes de Vente & Paiement",
      category: "Vente & Paiement",
      shortDesc: "Encaissement · Facturation",
      fullDesc: "Intégrez vos paiements mobiles et cartes bancaires.",
      benefits: JSON.stringify([
        "Paiement fluide & sécurisé",
        "Zéro friction à l'achat",
        "Suivi automatisé",
      ]),
      features: JSON.stringify([
        "Mobile Money, cartes & Stripe",
        "Factures automatiques",
        "Paiements uniques ou récurrents",
      ]),
      icon: "CreditCard",
      order: 9,
    },
    {
      slug: "automatisation-processus-commerciaux",
      title: "Automatisation Commerciale",
      category: "Vente & Paiement",
      shortDesc: "CRM · Relances · Gain de temps",
      fullDesc: "Connectez formulaires, CRM et WhatsApp automatiquement.",
      benefits: JSON.stringify([
        "Réponse instantanée",
        "Zéro prospect oublié",
        "Productivité décuplée",
      ]),
      features: JSON.stringify([
        "Alertes WhatsApp & Email",
        "Synchronisation CRM",
        "Relances intelligentes",
      ]),
      icon: "Zap",
      order: 10,
    },
    {
      slug: "community-management-reseaux-sociaux",
      title: "Community Management",
      category: "Communication & Contenu",
      shortDesc: "Réseaux · Engagement · Marque",
      fullDesc: "Animez et développez votre communauté chaque semaine.",
      benefits: JSON.stringify([
        "Présence régulière",
        "Audience engagée",
        "Image maîtrisée",
      ]),
      features: JSON.stringify([
        "Calendrier éditorial",
        "Publications & modération",
        "Suivi des performances",
      ]),
      icon: "MessageSquare",
      order: 11,
    },
    {
      slug: "production-audiovisuelle-montage-video",
      title: "Montage Vidéo & Reels",
      category: "Communication & Contenu",
      shortDesc: "Formats courts · Rétention",
      fullDesc: "Vidéos rythmées et sous-titrées pour capter l'attention.",
      benefits: JSON.stringify([
        "Rétention maximale",
        "Format viral Reels & TikTok",
        "Sous-titres dynamiques",
      ]),
      features: JSON.stringify([
        "Montage rythmé",
        "Habillage à votre image",
        "Sound design inclus",
      ]),
      icon: "Video",
      order: 12,
    },
    {
      slug: "identite-visuelle-charte-graphique",
      title: "Design & Identité Visuelle",
      category: "Design & Identité",
      shortDesc: "Logo · Charte · Supports",
      fullDesc: "Une image de marque forte et immédiatement reconnaissable.",
      benefits: JSON.stringify([
        "Différenciation claire",
        "Cohérence multi-supports",
        "Positionnement premium",
      ]),
      features: JSON.stringify([
        "Logo & déclinaisons",
        "Palette & typographies",
        "Visuels réseaux sociaux",
      ]),
      icon: "Palette",
      order: 13,
    },

    // ── COACHING REGROUPÉ PAR THÈME (icon = ads | ia | outils | contenu) ──
    {
      slug: "coaching-facebook-ads-acquisition",
      title: "Coaching Facebook Ads",
      category: "Coaching & Accompagnement",
      shortDesc: "Campagnes rentables · ROAS",
      fullDesc: "Pilotez vos publicités Meta de manière autonome et rentable.",
      benefits: JSON.stringify([
        "Autonomie complète",
        "Maîtrise du Business Manager",
        "Budget rentabilisé",
      ]),
      features: JSON.stringify([
        "Sessions 1-on-1 en direct",
        "Audit de vos campagnes",
        "Plan d'action sur-mesure",
      ]),
      icon: "ads",
      order: 14,
    },
    {
      slug: "coaching-audit-scaling-ads",
      title: "Audit & Scaling Publicitaire",
      category: "Coaching & Accompagnement",
      shortDesc: "Ciblage · Optimisation · Scaling",
      fullDesc: "Passez vos campagnes publicitaires au niveau supérieur.",
      benefits: JSON.stringify([
        "Réduction du coût par lead",
        "Stratégie de scaling claire",
        "Lecture précise des chiffres",
      ]),
      features: JSON.stringify([
        "Analyse en direct de vos comptes",
        "Structure de tests créatifs",
        "Suivi personnalisé",
      ]),
      icon: "ads",
      order: 15,
    },
    {
      slug: "coaching-intelligence-artificielle",
      title: "Intégration de l’IA en Entreprise",
      category: "Coaching & Accompagnement",
      shortDesc: "Workflows IA · Productivité",
      fullDesc: "Intégrez l'intelligence artificielle dans vos opérations quotidiennes.",
      benefits: JSON.stringify([
        "Exécution 3x plus rapide",
        "Processus modernisés",
        "Avantage concurrentiel immédiat",
      ]),
      features: JSON.stringify([
        "Sélection des outils IA adaptés",
        "Mise en place de workflows concrets",
        "Pratique sur vos cas réels",
      ]),
      icon: "ia",
      order: 16,
    },
    {
      slug: "coaching-prompt-engineering-ia",
      title: "Accompagnement Prompt & IA Métier",
      category: "Coaching & Accompagnement",
      shortDesc: "ChatGPT · Automatisation IA",
      fullDesc: "Maîtrisez l'IA générative pour rédiger, vendre et automatiser.",
      benefits: JSON.stringify([
        "Résultats précis dès le 1er prompt",
        "Gain de temps quotidien",
        "Autonomie d'équipe",
      ]),
      features: JSON.stringify([
        "Bibliothèque de prompts métiers",
        "Assistants IA personnalisés",
        "Exercices pratiques en direct",
      ]),
      icon: "ia",
      order: 17,
    },
    {
      slug: "coaching-creation-assistee-ia",
      title: "Création de Contenu & Visuels par IA",
      category: "Coaching & Accompagnement",
      shortDesc: "Contenus IA · Visuels · Rapidité",
      fullDesc: "Produisez visuels, textes et scripts grâce aux outils IA.",
      benefits: JSON.stringify([
        "Production continue sans blocage",
        "Qualité visuelle constante",
        "Coûts de création réduits",
      ]),
      features: JSON.stringify([
        "Outils IA texte, image & vidéo",
        "Workflow de création rapide",
        "Templates réutilisables",
      ]),
      icon: "ia",
      order: 18,
    },
    {
      slug: "coaching-maitrise-outils-numeriques",
      title: "Maîtrise des Outils Numériques",
      category: "Coaching & Accompagnement",
      shortDesc: "Web · CRM · Autonomie",
      fullDesc: "Prenez en main vos plateformes digitales sans stress technique.",
      benefits: JSON.stringify([
        "Zéro blocage technique",
        "Contrôle total de vos accès",
        "Méthode simple et pratique",
      ]),
      features: JSON.stringify([
        "Pratique sur vos propres outils",
        "CRM, hébergement & collaboration",
        "Fiches récapitulatives",
      ]),
      icon: "outils",
      order: 19,
    },
    {
      slug: "coaching-automatisation-outils",
      title: "Systèmes & Automatisation",
      category: "Coaching & Accompagnement",
      shortDesc: "WhatsApp · Process · Suivi",
      fullDesc: "Structurez vos outils pour suivre chaque prospect facilement.",
      benefits: JSON.stringify([
        "Organisation commerciale fluide",
        "Moins de tâches répétitives",
        "Suivi client rigoureux",
      ]),
      features: JSON.stringify([
        "Connexion formulaires & WhatsApp",
        "Mise en place d'un suivi CRM",
        "Coaching pas à pas",
      ]),
      icon: "outils",
      order: 20,
    },
    {
      slug: "coaching-creation-contenu",
      title: "Coaching Création de Contenu",
      category: "Coaching & Accompagnement",
      shortDesc: "Réseaux · Ligne éditoriale",
      fullDesc: "Créez des contenus qui attirent et convertissent votre audience.",
      benefits: JSON.stringify([
        "Idées claires chaque semaine",
        "Positionnement d'expert",
        "Meilleur engagement",
      ]),
      features: JSON.stringify([
        "Structure de posts vendeurs",
        "Calendrier de publication",
        "Retours directs sur vos contenus",
      ]),
      icon: "contenu",
      order: 21,
    },
    {
      slug: "coaching-video-courte-visibilite",
      title: "Formats Courts & Visibilité",
      category: "Coaching & Accompagnement",
      shortDesc: "Reels · TikTok · Impact",
      fullDesc: "Maîtrisez la vidéo courte pour exploser votre portée organique.",
      benefits: JSON.stringify([
        "Aisance face caméra",
        "Hooks qui retiennent l'attention",
        "Portée décuplée",
      ]),
      features: JSON.stringify([
        "Scripts courts efficaces",
        "Tournage smartphone pro",
        "Rythme & montage mobile",
      ]),
      icon: "contenu",
      order: 22,
    },
  ];

  // Clean up replaced legacy slugs so catalog stays crisp without duplicates
  const activeSlugs = services.map((s) => s.slug);
  await prisma.service.deleteMany({
    where: { slug: { notIn: activeSlugs } },
  });

  for (const s of services) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }
  console.log(`Seeded ${services.length} services.`);

  // 4. Portfolio — kept empty until real DIM projects are added
  await prisma.portfolioItem.deleteMany({});
  console.log("Cleared placeholder portfolio items (ready for real projects).");

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
