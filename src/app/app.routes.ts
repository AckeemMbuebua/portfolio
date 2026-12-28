import { Routes } from '@angular/router';
import { DEFAULT_PAGE_DESCRIPTION, DEFAULT_PAGE_TITLE } from './data/seo.data';
import { PORTFOLIO_PROJECTS } from './data/projects.data';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout').then((component) => component.MainLayout),
    children: [
      {
        path: '',
        title: DEFAULT_PAGE_TITLE,
        data: {
          seoDescription: DEFAULT_PAGE_DESCRIPTION,
        },
        loadComponent: () =>
          import('./features/home/home-page').then((component) => component.HomePage),
      },
      {
        path: 'projets',
        title: 'Projets web et design graphique — Ackeem Mbuebua',
        data: {
          seoDescription:
            'Découvrez les projets numériques, les missions d’appui et les réalisations graphiques d’Ackeem Mbuebua.',
        },
        loadComponent: () =>
          import('./features/projects/projects-page').then((component) => component.ProjectsPage),
      },
      {
        path: 'projets/:slug',
        title: (route) => {
          const project = PORTFOLIO_PROJECTS.find(
            (item) => item.slug === route.paramMap.get('slug'),
          );
          return project
            ? `${project.title} — Étude de cas | Ackeem Mbuebua`
            : 'Projet introuvable — Ackeem Mbuebua';
        },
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
          seoRobots: 'noindex, follow',
        },
        loadComponent: () =>
          import('./features/not-found/not-found-page').then((component) => component.NotFoundPage),
      },
    ],
  },
];
