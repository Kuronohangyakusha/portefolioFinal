// Contenu des projets : modifiez ce fichier pour mettre à jour la section Projets.
export type Project = {
  slug: string;
  title: string;
  tagline: string;
  stack: string[];
  github?: string; // absent = « Dépôt privé »
  demoUrl?: string; // lien Vimeo embed
  thumbnail?: string;
  featured?: boolean;
  problem: string;
  solution: string;
  features: string[];
  role: string;
};

export const projects: Project[] = [
  {
    slug: "gestion-salaires",
    demoUrl: "https://player.vimeo.com/video/1252085051",
    title: "Gestion des salaires multi-entreprises",
    tagline: "Application de paie pour plusieurs entreprises, avec données isolées par entreprise.",
    stack: ["React", "Vite", "Tailwind", "Recharts", "Node.js", "Express", "TypeScript", "Prisma", "MySQL", "JWT"],
    github: "https://github.com/Kuronohangyakusha/Gestion_Salaire",
    featured: true,
    problem: "Gérer la paie de plusieurs entreprises sans mélanger leurs données.",
    solution: "Une plateforme multi-entreprises avec rôles et données cloisonnées.",
    features: ["Rôles Super Admin, Admin, Caissier, Vigile", "Contrats fixe, journalier et honoraire", "Pointage par QR code", "Cycles de paie et bulletins", "Paiements partiels ou complets, reçus PDF", "Tableau de bord avec graphiques"],
    role: "Conception et développement full-stack.",
  },
  {
    slug: "evaluation-vigiles",
    demoUrl: "https://player.vimeo.com/video/1252088692",
    title: "Évaluation des vigiles",
    tagline: "Application web pensée comme une app mobile, réalisée pendant mon stage chez Sonatel.",
    stack: ["Node.js", "Express", "TypeScript", "Prisma", "MySQL", "Socket.IO"],
    github: "https://github.com/Kuronohangyakusha/gestion_evaluation_vigile", // [privé ou public à confirmer]
    problem: "Évaluer les vigiles de façon fiable et suivie.",
    solution: "Notation pondérée et notifications en temps réel.",
    features: ["Notifications en temps réel", "Système de notation pondéré", "Interface mobile-first"],
    role: "Développement pendant le stage chez Sonatel.",
  },
  {
    slug: "photodiay",
    demoUrl: "https://player.vimeo.com/video/1252090846",
    title: "PhotoDiay",
    tagline: "Place de marché d'achat et vente d'articles avec photo prise depuis l'application.",
    stack: ["Angular 20", "Node.js", "Express", "Prisma", "MySQL", "JWT"],
    github: "https://github.com/Kuronohangyakusha/photoDiaye",
    problem: "Vendre facilement des articles en toute confiance.",
    solution: "Annonces avec photo, validées par un admin.",
    features: ["Rôles Vendeur, Acheteur, Admin", "Validation par un admin", "Favoris et signalements", "Statistiques", "Expiration automatique des annonces"],
    role: "Développement full-stack.",
  },
  {
    slug: "todobigisst",
    demoUrl: "https://player.vimeo.com/video/1252090034",
    title: "TodoBigisst",
    tagline: "Gestion de tâches avec image, note vocale et permissions.",
    stack: ["React", "Vite", "Tailwind", "Express", "TypeScript", "Prisma", "MySQL", "JWT", "Zod"],
    github: "https://github.com/Kuronohangyakusha/ProjetTacheReact",
    problem: "Organiser des tâches partagées avec des droits différents.",
    solution: "Tâches enrichies et permissions fines.",
    features: ["Image et note vocale", "Permissions lire, modifier, créer", "Historique des actions", "Recherche, filtres, tri, pagination"],
    role: "Développement full-stack.",
  },
  {
    slug: "atelier360",
    demoUrl: "https://player.vimeo.com/video/1252089350",
    title: "Atelier360",
    tagline: "Gestion d'atelier : réservations, inventaires et plannings.",
    stack: ["Django", "Django REST Framework", "MySQL"],
    github: "https://github.com/YoussouphaSY/atelier360",
    problem: "Coordonner le matériel et les activités d'un atelier.",
    solution: "Une application centralisée à quatre rôles.",
    features: ["Réservation de matériel", "Inventaires", "Plannings et activités", "Notifications", "Rôles admin, responsable métier, formateur, gestionnaire"],
    role: "Projet d'équipe [mon rôle à préciser].",
  },
  {
    slug: "pharma-sen-finder",
    demoUrl: "https://player.vimeo.com/video/1252091839",
    title: "Pharma Sen Finder",
    tagline: "Localisation des pharmacies et recherche de médicaments disponibles dans la zone la plus proche.",
    stack: ["React", "Node.js", "Express", "Prisma", "MySQL"],
    github: "https://github.com/Kuronohangyakusha/pharma-sen-finder",
    problem: "Trouver rapidement une pharmacie et un médicament disponible à proximité.",
    solution: "Une application qui localise les pharmacies et facilite la recherche de médicaments dans la zone la plus proche de l'utilisateur.",
    features: ["Recherche de pharmacies à proximité", "Localisation des médicaments disponibles", "Résultats adaptés à la zone de l'utilisateur"],
    role: "Conception et développement de l'application.",
  },
];
