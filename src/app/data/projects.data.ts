import {
  GraphicWork,
  PortfolioProject,
  SupportMission,
} from '../core/models/portfolio-project.model';

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'cinolu',
    slug: 'cinolu',
    liveUrl: 'https://cinolu.org',
    title: 'cinolu.org',
    context:
      'Contribution collective à la refonte du site de CINOLU, dans le cadre de mon travail chez CINOLU.',
    need: 'Harmoniser les interfaces publiques et les espaces utilisateurs, et les adapter aux écrans mobiles.',
    shortDescription:
      'J’ai participé à la refonte de cinolu.org en développant et en ajustant plusieurs interfaces Angular, avec un travail sur les composants, le responsive et les espaces publics et utilisateurs.',
    category: 'web-platform',
    featured: true,
    role: 'Développeur front-end',
    coverImage: {
      src: '/images/projects/cinolu/cinolu.org.webp',
      alt: 'Page d’accueil de cinolu.org',
      width: 1913,
      height: 942,
    },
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
    title: 'Groupe Afrimmo',
    context: 'Développement front-end du site vitrine immobilier du Groupe Afrimmo.',
    need: 'Présenter les activités et les services en français et en anglais, sur ordinateur et sur mobile.',
    shortDescription:
      'J’ai développé l’interface du site vitrine du Groupe Afrimmo afin de présenter ses activités et ses services en français et en anglais.',
    category: 'real-estate-website',
    featured: true,
    role: 'Développeur front-end',
    coverImage: {
      src: '/images/projects/afrimmo/groupeafrimmo.com.webp',
      alt: 'Page d’accueil du site Groupe Afrimmo',
      width: 1906,
      height: 903,
    },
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
    title: 'InfoQuiz',
    context: 'Projet académique de conception et de développement d’une application de bureau.',
    need: 'Permettre aux étudiants de répondre à des quiz selon leur promotion et leur niveau, avec une gestion des questions et des résultats.',
    shortDescription:
      'Application académique de quiz informatique permettant aux étudiants de répondre à des questions selon leur promotion et leur niveau de difficulté.',
    category: 'academic-desktop-application',
    featured: false,
    role: 'Conception et développement académique',
    coverImage: {
      src: '/images/projects/infoquiz/infoquiz-accueil.webp',
      alt: 'Écran d’accueil de l’application académique InfoQuiz',
      width: 1111,
      height: 842,
    },
    gallery: [
      {
        src: '/images/projects/infoquiz/infoquiz-connexion.webp',
        alt: 'Écran de connexion à l’espace InfoQuiz avec les champs matricule et mot de passe',
        caption: 'Connexion à l’application',
        width: 1109,
        height: 846,
      },
      {
        src: '/images/projects/infoquiz/infoquiz-administration.webp',
        alt: 'Tableau de bord administrateur d’InfoQuiz donnant accès aux questions, utilisateurs et résultats',
        caption: 'Tableau de bord administrateur',
        width: 1109,
        height: 842,
      },
      {
        src: '/images/projects/infoquiz/infoquiz-questions.webp',
        alt: 'Interface de gestion des questions d’InfoQuiz avec filtres, tableau et actions',
        caption: 'Gestion des questions',
        width: 1109,
        height: 842,
      },
      {
        src: '/images/projects/infoquiz/infoquiz-etudiant.webp',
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
    coverImage: {
      src: '/images/projects/ukamili/digipulse.webp',
      alt: 'Page d’accueil de la plateforme Ukamili DigiPulse',
      width: 1917,
      height: 943,
    },
    title: 'Ukamili DigiPulse',
    type: 'Plateforme numérique',
    description:
      'Mission d’appui front-end sur une plateforme existante : normalisation de composants, ajustement de plusieurs interfaces et correction de problèmes de navigation et d’affichage.',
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
    title: 'Ukamili Deal Room',
    type: 'Plateforme numérique',
    description:
      'Mission d’appui front-end sur une plateforme existante, centrée sur les tableaux de bord, la cohérence visuelle des composants et l’optimisation de certains chargements.',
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
      'Logo et déclinaisons sur papeterie, textile, signalétique et supports numériques.',
    thumbnailImage: {
      src: '/images/projects/graphic-design/jomaia-tech-thumbnail.webp',
      alt: 'Aperçu de la planche d’identité visuelle JOMAIA TECH.',
      width: 632,
      height: 1000,
    },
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
      'Logo, palette et mises en situation pour une identité visuelle liée au secteur de l’énergie.',
    thumbnailImage: {
      src: '/images/projects/graphic-design/oasis-electrical-thumbnail.webp',
      alt: 'Aperçu de la planche d’identité visuelle Oasis Electrical.',
      width: 571,
      height: 1000,
    },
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
    shortDescription: 'Déclinaisons du logo sur façade, textile, papeterie et packaging.',
    thumbnailImage: {
      src: '/images/projects/graphic-design/arice-fashion-thumbnail.webp',
      alt: 'Aperçu des déclinaisons de l’identité Arice Fashion.',
      width: 1000,
      height: 1000,
    },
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
    shortDescription: 'Dépliant imprimé présentant l’application et ses principaux services.',
    thumbnailImage: {
      src: '/images/projects/graphic-design/gotaxi-thumbnail.webp',
      alt: 'Aperçu du dépliant promotionnel GoTaxi.',
      width: 1000,
      height: 800,
    },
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
