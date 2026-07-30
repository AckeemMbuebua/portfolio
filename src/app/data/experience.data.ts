export interface PortfolioExperience {
  id: string;
  title: string;
  organization: string;
  period: string | null;
  description: string;
}

export const PORTFOLIO_EXPERIENCES: readonly PortfolioExperience[] = [
  {
    id: 'cinolu-front-end',
    title: 'Développeur front-end',
    organization: 'CINOLU',
    period: 'Depuis juillet 2025',
    description:
      'Développement et amélioration d’interfaces web, normalisation des composants et participation à l’évolution de plusieurs plateformes numériques.',
  },
  {
    id: 'cinolu-internship',
    title: 'Stagiaire en développement web',
    organization: 'CINOLU',
    period: 'Avril à juillet 2024',
    description: 'Participation à la création de sites web et à la conception d’interfaces UI/UX.',
  },
  {
    id: 'smart-concept-founder',
    title: 'Fondateur',
    organization: 'Smart Concept RDC',
    period: null,
    description:
      'Conception de solutions digitales, de supports graphiques et d’identités visuelles pour différents projets.',
  },
];
