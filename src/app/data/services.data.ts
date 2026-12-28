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
    id: 'business-solutions',
    title: 'Applications et outils métier',
    description:
      'Simplifiez vos tâches et le suivi de vos informations avec des outils web conçus à partir de vos processus et de vos besoins.',
  },
  {
    id: 'professional-email',
    title: 'Messagerie professionnelle et domaines',
    description:
      'Utilisez des adresses e-mail au nom de votre organisation, avec la configuration de votre domaine et de vos boîtes de réception.',
  },
  {
    id: 'ui-ux-optimization',
    title: 'UI/UX et optimisation d’interfaces',
    description:
      'Facilitez l’accès à vos services grâce à des parcours clairs et des interfaces cohérentes, adaptées aux différents écrans.',
  },
  {
    id: 'graphic-design',
    title: 'Identité visuelle et supports graphiques',
    description:
      'Rendez votre marque reconnaissable avec une identité visuelle cohérente et des supports de communication imprimés et numériques.',
  },
];
