# Portfolio d’Ackeem Mbuebua

Portfolio personnel d’Ackeem Mbuebua, développeur front-end et designer graphique basé à
Lubumbashi. L’UI/UX relie les deux dimensions du profil : conception d’interfaces numériques,
identités visuelles et supports de communication.

Le site présente trois projets principaux, deux missions d’appui clairement identifiées et quatre
réalisations graphiques.

## Stack

- Angular 21 avec composants standalone
- TypeScript
- Tailwind CSS 4 et CSS natif
- Vitest
- pnpm

## Développement local

Prérequis : Node.js 20.19 ou une version LTS plus récente, et pnpm 10.

```bash
pnpm install
pnpm start
```

Le site est alors disponible sur `http://localhost:4200`.

## Vérification

```bash
pnpm test:ci
pnpm exec tsc -p tsconfig.app.json --noEmit
pnpm format:check
pnpm build
```

Le build de production est généré dans `dist/portfolio/browser`.

## Médias

Les médias déployés sont placés dans `public`. Les sources haute définition qui ne doivent pas être
servies par le site sont conservées dans `assets/sources`.

## Informations à configurer avant le déploiement

- adresse e-mail professionnelle ;
- numéro ou lien WhatsApp ;
- profils LinkedIn et GitHub ;
- liens publics de Ukamili DigiPulse et Ukamili Deal Room ;
- lien public du Groupe Afrimmo, lorsqu’il sera confirmé ;
- CV téléchargeable ;
- domaine final et URLs absolues associées.

Les coordonnées se configurent dans `src/app/data/contact.data.ts`. Tant qu’aucun moyen de contact
réel n’est renseigné, les appels à l’action, la navigation et la section Contact restent masqués.

Ne pas ajouter de secret, de jeton ou d’information sensible dans ce fichier si le dépôt est public.

## Déploiement

Le fichier `vercel.json` contient la configuration nécessaire à un déploiement Vercel. Aucun
déploiement n’est réalisé automatiquement depuis les scripts du projet.
