# Portfolio d’Ackeem Mbuebua

Portfolio personnel d’Ackeem Mbuebua, développeur front-end et designer graphique basé à
Lubumbashi. Le site présente des projets web, des missions d’appui front-end et des travaux de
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
```

Le build de production est généré dans `dist/portfolio/browser`.

## Structure essentielle

- `src/app/data` : contenus structurés du portfolio ;
- `src/app/features` : pages et sections principales ;
- `src/app/layout` : en-tête, navigation et pied de page ;
- `public` : médias réellement servis par le site ;
- `assets/sources` : sources haute définition non déployées.

## Configuration avant mise en ligne

Les coordonnées réelles se configurent dans `src/app/data/contact.data.ts`. Tant qu’aucun moyen de
contact n’est renseigné, les appels à l’action, la navigation et la section Contact restent masqués.

Restent également à confirmer avant publication : les liens publics du Groupe Afrimmo et des deux
missions Ukamili, le CV téléchargeable, ainsi que le domaine final. Le domaine permettra de finaliser
les URLs canoniques absolues et le sitemap. Aucun secret ou jeton ne doit être ajouté au dépôt.

## Déploiement

`vercel.json` configure le framework Angular, la commande de build, le dossier de sortie et la
réécriture des routes de l’application. Aucun déploiement n’est déclenché par les scripts du projet.
