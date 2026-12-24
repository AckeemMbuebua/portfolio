# Portfolio d’Ackeem Mbuebua

## Présentation

Portfolio personnel d’Ackeem Mbuebua, développeur front-end et designer graphique basé à
Lubumbashi. Le site présente ses projets web, ses missions d’appui front-end et ses travaux de
design graphique.

## Stack

- Angular 21 et TypeScript
- Tailwind CSS 4 et CSS natif
- pnpm

## Installation

Prérequis : Node.js 20.19 ou une version LTS plus récente, et pnpm 10.

```bash
pnpm install
pnpm start
```

Le serveur local est disponible sur `http://localhost:4200`.

## Commandes

```bash
pnpm start
pnpm typecheck
pnpm format:check
pnpm build
pnpm verify:build
```

## Build

`pnpm build` génère la version de production dans `dist/portfolio/browser`, puis les métadonnées
HTML des cinq routes publiques via `scripts/generate-route-metadata.mjs`. Ce script réutilise
les données de contact, de projets et de SEO. Les aperçus sociaux disposent ainsi du titre,
de la description et de l’image de chaque étude de cas sans exécuter JavaScript.
Le contenu des pages reste rendu côté navigateur : il ne s’agit pas d’un prérendu complet.

## Structure

- `src/app/data` : contenus structurés et coordonnées professionnelles ;
- `src/app/features` : pages, sections et études de cas ;
- `src/app/layout` : en-tête, navigation et pied de page ;
- `public` : images optimisées et fichiers SEO servis en production ;
- `assets/sources` : sources haute définition non déployées.

## Configuration

Les coordonnées professionnelles sont centralisées dans `src/app/data/contact.data.ts`. Les
métadonnées partagées et l’origine de production `https://www.ackeem.dev` sont définies dans
`src/app/data/seo.data.ts`.

## Déploiement

`vercel.json` configure le build Angular, le dossier de sortie et la réécriture des routes.
Les URL publiques utilisent `https://www.ackeem.dev`. La configuration de domaine existante est conservée.
Aucun déploiement n’est déclenché par les scripts du dépôt.
