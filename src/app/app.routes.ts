import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout').then((component) => component.MainLayout),
    children: [
      {
        path: '',
        title: 'Ackeem Mbuebua — Développeur Front-end et UI/UX Designer à Lubumbashi',
        data: {
          seoDescription:
            'Portfolio d’Ackeem Mbuebua, développeur front-end et UI/UX Designer basé à Lubumbashi. Découvrez ses projets web et ses contributions à l’amélioration de plateformes numériques.',
        },
        loadComponent: () =>
          import('./features/home/home-page').then((component) => component.HomePage),
      },
      {
        path: 'projets',
        title: 'Projets web, logiciels et créatifs — Ackeem Mbuebua',
        data: {
          seoDescription:
            'Découvrez les principaux projets d’Ackeem Mbuebua ainsi que ses contributions en appui sur des plateformes numériques existantes.',
        },
        loadComponent: () =>
          import('./features/projects/projects-page').then((component) => component.ProjectsPage),
      },
      {
        path: 'projets/:slug',
        title: 'Étude de cas — Ackeem Mbuebua',
        data: {
          seoDescription:
            'Découvrez la présentation, le rôle, les principales contributions et les technologies de ce projet.',
        },
        loadComponent: () =>
          import('./features/projects/project-detail-page').then(
            (component) => component.ProjectDetailPage,
          ),
      },
      {
        path: '**',
        title: 'Page introuvable — Ackeem Mbuebua',
        data: {
          seoDescription:
            'Cette page n’existe pas ou a été déplacée. Retrouvez le portfolio et les projets d’Ackeem Mbuebua.',
        },
        loadComponent: () =>
          import('./features/not-found/not-found-page').then((component) => component.NotFoundPage),
      },
    ],
  },
];
