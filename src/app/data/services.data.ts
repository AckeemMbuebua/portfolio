export interface PortfolioService {
  id: string;
  title: string;
  description: string;
}

export const PORTFOLIO_SERVICES: readonly PortfolioService[] = [
  {
    id: 'web-development',
    title: 'Développement web',
    description: 'Création et amélioration de sites web et d’interfaces responsives.',
  },
  {
    id: 'ui-ux-optimization',
    title: 'UI/UX et optimisation',
    description:
      'Normalisation de composants, amélioration des parcours et optimisation d’interfaces existantes.',
  },
  {
    id: 'graphic-design',
    title: 'Design graphique',
    description:
      'Création de supports visuels et d’identités graphiques adaptés aux besoins des organisations.',
  },
];
