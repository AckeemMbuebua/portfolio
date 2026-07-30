import {
  GraphicWork,
  PortfolioProject,
  SupportMission,
} from '../core/models/portfolio-project.model';

export const PORTFOLIO_PROJECTS = [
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
    coverImage: '/images/projects/cinolu/cinolu.org.png',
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
      'Conception et développement d’un site vitrine moderne destiné à présenter les activités, services et réalisations du Groupe Afrimmo.',
    category: 'real-estate-website',
    featured: true,
    role: 'Développeur front-end',
    coverImage: '/images/projects/afrimmo/groupeafrimmo.com.png',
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
    featured: true,
    role: 'Conception et développement de l’application',
    coverImage: "/images/projects/infoQuiz/Capture d'écran 2026-07-14 094537.png",
    coverImageAlt: 'Écran d’accueil de l’application académique InfoQuiz',
    gallery: [],
    technologies: ['Java', 'JavaFX', 'MariaDB'],
    contributions: [
      'Création des interfaces',
      'Gestion de l’authentification',
      'Gestion des quiz et des résultats',
      'Connexion à la base de données',
    ],
  },
] as const satisfies readonly PortfolioProject[];

export const SUPPORT_MISSIONS = [
  {
    id: 'ukamili-digipulse',
    hasDetailPage: false,
    liveUrl: 'URL_UKAMILI_DIGIPULSE_A_REMPLACER',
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
    liveUrl: 'URL_UKAMILI_DEAL_ROOM_A_REMPLACER',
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
] as const satisfies readonly SupportMission[];

export const GRAPHIC_WORKS = [
  {
    id: 'jomaia-tech',
    title: 'JOMAIA TECH',
    type: 'Identité visuelle',
    description:
      'Création d’une identité de marque et déclinaison du logo sur des supports numériques et physiques.',
    coverImage: '/images/projects/graphic-design/jomaia-tech.webp',
    coverImageAlt: 'Planche d’identité visuelle de JOMAIA TECH',
    imageWidth: 1200,
    imageHeight: 1900,
  },
  {
    id: 'oasis-electrical',
    title: 'Oasis Electrical',
    type: 'Identité visuelle',
    description:
      'Conception d’un univers graphique cohérent autour de l’énergie, avec logo, palette et mises en situation.',
    coverImage: '/images/projects/graphic-design/oasis-electrical.webp',
    coverImageAlt: 'Présentation de l’identité visuelle d’Oasis Electrical',
    imageWidth: 1400,
    imageHeight: 2450,
  },
  {
    id: 'arice-fashion',
    title: 'Arice Fashion',
    type: 'Identité de marque',
    description:
      'Développement d’un univers visuel destiné à la mode, décliné sur une façade, du textile et du packaging.',
    coverImage: '/images/projects/graphic-design/arice-fashion.webp',
    coverImageAlt: 'Déclinaisons de l’identité de marque Arice Fashion',
    imageWidth: 1400,
    imageHeight: 1400,
  },
  {
    id: 'gotaxi',
    title: 'GoTaxi',
    type: 'Supports de communication',
    description:
      'Conception de supports imprimés destinés à présenter l’application et ses différents services.',
    coverImage: '/images/projects/graphic-design/gotaxi.webp',
    coverImageAlt: 'Dépliant promotionnel conçu pour GoTaxi',
    imageWidth: 1400,
    imageHeight: 1120,
  },
] as const satisfies readonly GraphicWork[];

export const FEATURED_PROJECTS = PORTFOLIO_PROJECTS.filter((project) => project.featured);
