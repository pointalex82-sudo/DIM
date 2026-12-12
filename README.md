# Digital Influence Marketing (DIM) — Plateforme Web Officielle

> Site web professionnel, fonctionnel, responsive et administrable conçu pour l'agence **Digital Influence Marketing (DIM)**.

---

## 1. Identité Visuelle & Direction Artistique

La direction artistique du site respecte rigoureusement la charte graphique officielle fournie :

* **Emblème & Concept** : La **Cible** (viser juste, ciblage précis de l'audience) combinée au **Gouvernail** (direction stratégique, pilotage de la croissance).
* **Couleurs Officielles** :
  * **Rose Magenta Vif** : `#F708A1` (Pantone 213 C)
  * **Bleu Électrique (Palatinate Blue)** : `#082AF7` (Pantone 2736 C)
  * **Sun Yellow** : `#F7D508` (Pantone 116 C)
  * **Erin Green** : `#08F75E` (Pantone 802 C)
  * **Dark Slate UI** : `#070A13` et `#0D1322` pour un contraste technologique et une mise en valeur haut de gamme.
* **Typographies Officielles** :
  * **Maven Pro** : Titres percutants, punchlines et badges de marque.
  * **Ubuntu** : Corps de texte, interfaces, navigation et formulaires.

---

## 2. Architecture des Pages Publiques

1. **Accueil (`/`)** :
   * Hero avec proposition de valeur claire.
   * Présentation des 3 dimensions de DIM : *Réalisation de solutions digitales*, *Accompagnement des entreprises*, *Coaching & transmission*.
   * Catalogue des prestations en vedette avec modal de demande instantanée.
   * Méthodologie en 4 étapes.
   * Aperçu des réalisations concrètes.
   * Bannière d'appel à l'action et intégration WhatsApp.
2. **À Propos (`/a-propos`)** :
   * Histoire, mission d'émancipation par le numérique, vision et valeurs cardinales (Excellence, Agilité, Transparence, Transmission).
   * Espace collectif pour les talents de DIM.
3. **Nos Services (`/services`)** :
   * Catalogue complet filtrable par 6 catégories avec recherche instantanée.
   * Fiches détaillées par prestation (`/services/[slug]`) avec bénéfices, caractéristiques et bouton de commande pré-rempli.
4. **Coaching & Formations (`/coaching`)** :
   * Mise en valeur de la transmission de compétences (Facebook Ads, IA générative appliquée, gestion des outils digitaux).
   * Formulaire de demande sans calendrier rigide contraignant.
5. **Réalisations (`/realisations`)** :
   * Portfolio filtrable avec contexte, solutions apportées et résultats authentiques.
6. **Contact (`/contact`)** :
   * Formulaire complet avec coordonnées officielles (`+228 99 29 11 77`, `contact@digitalinfluencemarketing.com`, Lomé, Togo) et redirection WhatsApp fluide.

---

## 3. Entonnoir de Vente & CRM Administrateur

* **Demande de prestation 1-clic** : Chaque prestation pré-remplit automatiquement le formulaire.
* **Persistance en base de données** : Enregistrement immédiat dans SQLite (Prisma ORM) avec statut initial `NOUVELLE`.
* **Suivi des 10 statuts requis** :
  1. `NOUVELLE` (Nouvelle demande)
  2. `EN_COURS` (En cours de traitement)
  3. `CONTACT_ETABLI` (Contact établi)
  4. `DEVIS_TRANSMIS` (Devis transmis)
  5. `DEVIS_ACCEPTE` (Devis accepté)
  6. `EN_ATTENTE_PAIEMENT` (En attente de paiement)
  7. `PAIEMENT_CONFIRME` (Paiement confirmé)
  8. `PROJET_EN_COURS` (Projet en cours)
  9. `PROJET_TERMINE` (Projet terminé)
  10. `ANNULEE` (Demande annulée)
* **Action WhatsApp Directe** : L'administrateur peut cliquer sur l'icône WhatsApp à côté de chaque prospect pour engager la conversation immédiatement avec un message contextualisé.
* **Notes Internes** : Espace réservé à l'équipe pour consigner l'avancement des échanges.

---

## 4. Espace Administrateur Sécurisé (`/admin`)

* **Authentification** : Protégé par middleware Next.js, cookies HTTP-Only SameSite et hachage bcrypt.
* **Identifiants par défaut** :
  * **Email** : `admin@digitalinfluencemarketing.com`
  * **Mot de passe** : `admin_dim_2026_secure!`
* **Modules disponibles** :
  * **Tableau de Bord (`/admin`)** : KPI en temps réel et flux des dernières demandes.
  * **Demandes & CRM (`/admin/demandes`)** : Recherche globale, filtrage par statut, modal d'édition et notes.
  * **Gestion des Prestations (`/admin/services`)** : Ajout, modification, désactivation, réorganisation de l'ordre d'affichage.
  * **Gestion du Portfolio (`/admin/portfolio`)** : Ajout, modification et suppression des études de cas.
  * **Paramètres & Coordonnées (`/admin/settings`)** : Modification du numéro WhatsApp, téléphone, e-mail, réseaux sociaux et textes clés.

---

## 5. Démarrage Rapide

### Prérequis
* Node.js v18+ (testé avec Node v24)
* npm ou pnpm

### Installation & Lancement
```bash
# 1. Cloner ou naviguer dans le dossier
cd DIM

# 2. Configurer les variables d'environnement (copier .env.example)
cp .env.example .env

# 3. Synchroniser la base de données et initialiser les données
npm run prisma:push
npm run prisma:seed

# 4. Lancer en mode développement
npm run dev

# 5. Ou compiler et lancer en mode production
npm run build
npm run start
```

Le site est accessible à l'adresse : **`http://localhost:3000`**  
L'espace administrateur est accessible sur : **`http://localhost:3000/admin`**

