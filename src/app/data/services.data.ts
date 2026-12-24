export interface PortfolioService {
  id: string;
  title: string;
  description: string;
}

export const PORTFOLIO_SERVICES: readonly PortfolioService[] = [
  {
    id: 'web-development',
    title: 'Création et refonte de sites web',
    description:
      'Présentez vos activités et vos services sur un site professionnel, facile à consulter sur mobile comme sur ordinateur.',
  },
  {
    id: 'professional-email',
    title: 'Messageries professionnelles et domaines',
    description:
      'Utilisez des adresses e-mail au nom de votre organisation, avec la configuration de votre domaine et de vos boîtes de réception.',
  },
  {
    id: 'business-solutions',
    title: 'Digitalisation et solutions web',
    description:
      'Simplifiez vos tâches et le suivi de vos informations avec des outils web conçus à partir de vos processus et de vos besoins.',
  },
  {
    id: 'ui-ux-optimization',
    title: 'UI/UX et optimisation d’interfaces',
    description:
      'Facilitez l’accès à vos services grâce à des parcours clairs et des interfaces cohérentes, adaptées aux différents écrans.',
  },
  {
    id: 'graphic-design',
    title: 'Design graphique et identité visuelle',
    description:
      'Rendez votre marque reconnaissable avec une identité visuelle cohérente et des supports de communication imprimés et numériques.',
  },
];
