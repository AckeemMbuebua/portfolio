export interface PortfolioExperience {
  id: string;
  title: string;
  organization: string;
  period: string | null;
  description: string;
}

export interface PortfolioEducation {
  id: string;
  title: string;
  organization: string;
  year: number;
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
    title: 'Fondateur — Smart Concept RDC',
    organization: 'Initiative créative personnelle',
    period: null,
    description:
      'Conception de solutions digitales, d’identités visuelles et de supports de communication pour différents projets.',
  },
];

export const PORTFOLIO_EDUCATION: PortfolioEducation = {
  id: 'kadea-web-mobile',
  title: 'Développeur web & mobile',
  organization: 'Kadea',
  year: 2024,
  description: 'Formation certifiante en développement web et mobile.',
};
