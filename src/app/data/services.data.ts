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
    title: 'UI/UX et optimisation d’interfaces',
    description:
      'Conception d’interfaces, normalisation de composants et amélioration des parcours utilisateurs.',
  },
  {
    id: 'graphic-design',
    title: 'Design graphique et identité visuelle',
    description:
      'Création d’identités visuelles, de supports de communication et de documents graphiques adaptés aux besoins des organisations.',
  },
];
