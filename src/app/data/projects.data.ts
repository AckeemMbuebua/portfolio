import {
  GraphicWork,
  PortfolioProject,
  SupportMission,
} from '../core/models/portfolio-project.model';

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'cinolu',
    slug: 'cinolu',
    hasDetailPage: true,
    liveUrl: 'https://cinolu.org',
    title: 'cinolu.org',
    shortDescription:
      'Participation à la refonte et à l’amélioration des interfaces de CINOLU, avec un travail particulier sur la cohérence visuelle, le responsive et l’expérience utilisateur.',
    category: 'web-platform',
    featured: true,
    role: 'Développeur front-end',
    coverImage: '/images/projects/cinolu/cinolu.org.webp',
    coverImageAlt: 'Page d’accueil de cinolu.org',
    gallery: [],
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS'],
    contributions: [
      'Développement et amélioration d’interfaces Angular',
      'Harmonisation des composants et du design system',
      'Amélioration du responsive',
      'Intervention sur plusieurs pages publiques et espaces utilisateurs',
    ],
  },
  {
    id: 'groupe-afrimmo',
    slug: 'groupe-afrimmo',
    hasDetailPage: true,
    title: 'Groupe Afrimmo',
    shortDescription:
      'Conception et développement de l’interface d’un site vitrine destiné à présenter les activités et les services du Groupe Afrimmo.',
    category: 'real-estate-website',
    featured: true,
    role: 'Développeur front-end',
    coverImage: '/images/projects/afrimmo/groupeafrimmo.com.webp',
    coverImageAlt: 'Page d’accueil du site Groupe Afrimmo',
    gallery: [],
    technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    contributions: [
      'Développement de l’interface',
      'Adaptation du site aux écrans mobiles',
      'Intégration des contenus français et anglais',
      'Déploiement du site sur Vercel',
    ],
  },
  {
    id: 'infoquiz',
    slug: 'infoquiz',
    hasDetailPage: true,
    title: 'InfoQuiz',
    shortDescription:
      'Application académique de quiz informatique permettant aux étudiants de répondre à des questions selon leur promotion et leur niveau de difficulté.',
    category: 'academic-desktop-application',
    featured: false,
    role: 'Conception et développement académique',
    coverImage: "/images/projects/infoQuiz/Capture d'écran 2026-07-14 094537.png",
    coverImageAlt: 'Écran d’accueil de l’application académique InfoQuiz',
    gallery: [
      {
        src: "/images/projects/infoQuiz/Capture d'écran 2026-07-14 094552.png",
        alt: 'Écran de connexion à l’espace InfoQuiz avec les champs matricule et mot de passe',
        caption: 'Connexion à l’application',
        width: 1109,
        height: 846,
      },
      {
        src: "/images/projects/infoQuiz/Capture d'écran 2026-07-14 094713.png",
        alt: 'Tableau de bord administrateur d’InfoQuiz donnant accès aux questions, utilisateurs et résultats',
        caption: 'Tableau de bord administrateur',
        width: 1109,
        height: 842,
      },
      {
        src: "/images/projects/infoQuiz/Capture d'écran 2026-07-14 094728.png",
        alt: 'Interface de gestion des questions d’InfoQuiz avec filtres, tableau et actions',
        caption: 'Gestion des questions',
        width: 1109,
        height: 842,
      },
      {
        src: "/images/projects/infoQuiz/Capture d'écran 2026-07-14 095319.png",
        alt: 'Tableau de bord étudiant d’InfoQuiz proposant de commencer un quiz ou consulter l’historique',
        caption: 'Tableau de bord étudiant',
        width: 1109,
        height: 842,
      },
    ],
    technologies: ['Java', 'JavaFX', 'MariaDB'],
    contributions: [
      'Création des interfaces',
      'Gestion de l’authentification',
      'Gestion des quiz et des résultats',
      'Connexion à la base de données',
    ],
  },
];

export const SUPPORT_MISSIONS: readonly SupportMission[] = [
  {
    id: 'ukamili-digipulse',
    hasDetailPage: false,
    coverImage: '/images/projects/Pulse/digiPulse.png',
    coverImageAlt: 'Page d’accueil de la plateforme Ukamili DigiPulse',
    title: 'Ukamili DigiPulse',
    type: 'Plateforme numérique',
    description:
      'Intervention en appui sur une plateforme existante afin de normaliser plusieurs interfaces, améliorer certains parcours utilisateurs et optimiser des comportements front-end.',
    role: 'Appui front-end et UI/UX',
    technologies: ['Base44', 'React', 'Tailwind CSS'],
    contributions: [
      'Normalisation de composants',
      'Amélioration de certaines interfaces',
      'Correction de problèmes de navigation',
      'Optimisation de certains affichages et chargements',
    ],
  },
  {
    id: 'ukamili-deal-room',
    hasDetailPage: false,
    coverImage: '/images/projects/dealRoom/dealRoom.png',
    coverImageAlt: 'Profil utilisateur de la plateforme Ukamili Deal Room',
    title: 'Ukamili Deal Room',
    type: 'Plateforme numérique',
    description:
      'Participation à l’amélioration d’une plateforme existante, notamment sur la cohérence des tableaux de bord, la normalisation visuelle et les performances de certaines interfaces.',
    role: 'Appui front-end, normalisation et optimisation',
    technologies: ['Base44', 'React', 'Tailwind CSS'],
    contributions: [
      'Amélioration de tableaux de bord',
      'Harmonisation visuelle',
      'Correction de certains comportements',
      'Optimisation de composants et de chargements',
    ],
  },
];

export const GRAPHIC_WORKS: readonly GraphicWork[] = [
  {
    id: 'jomaia-tech',
    title: 'JOMAIA TECH',
    category: 'Identité visuelle',
    shortDescription:
      'Identité visuelle et déclinaisons du logo sur différents supports numériques et physiques.',
    coverImage: {
      src: '/images/projects/graphic-design/jomaia-tech.webp',
      alt: 'Planche d’identité visuelle JOMAIA TECH présentant le logo, ses variantes et plusieurs applications sur supports.',
      width: 1200,
      height: 1900,
    },
    featured: true,
  },
  {
    id: 'oasis-electrical',
    title: 'Oasis Electrical',
    category: 'Identité visuelle',
    shortDescription:
      'Univers graphique autour de l’énergie, comprenant logo, palette et mises en situation.',
    coverImage: {
      src: '/images/projects/graphic-design/oasis-electrical.webp',
      alt: 'Planche d’identité visuelle Oasis Electrical présentant le logo, la palette et plusieurs mises en situation.',
      width: 1400,
      height: 2450,
    },
    featured: false,
  },
  {
    id: 'arice-fashion',
    title: 'Arice Fashion',
    category: 'Identité de marque',
    shortDescription:
      'Déclinaison d’une identité de marque dans les univers de la mode, du textile et du packaging.',
    coverImage: {
      src: '/images/projects/graphic-design/arice-fashion.webp',
      alt: 'Déclinaisons de l’identité Arice Fashion sur une façade, du textile et du packaging.',
      width: 1400,
      height: 1400,
    },
    featured: false,
  },
  {
    id: 'gotaxi',
    title: 'GoTaxi',
    category: 'Supports de communication',
    shortDescription:
      'Supports imprimés destinés à présenter l’application et ses principaux services.',
    coverImage: {
      src: '/images/projects/graphic-design/gotaxi.webp',
      alt: 'Dépliant promotionnel GoTaxi présentant l’application et ses différents services.',
      width: 1400,
      height: 1120,
    },
    featured: true,
  },
];

export const FEATURED_PROJECTS = PORTFOLIO_PROJECTS.filter((project) => project.featured);
export const FEATURED_GRAPHIC_WORKS = GRAPHIC_WORKS.filter((work) => work.featured);
