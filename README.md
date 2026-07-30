# Portfolio d’Ackeem Mbuebua

Portfolio personnel d’Ackeem Mbuebua, développeur front-end et UI/UX Designer basé à Lubumbashi. Le site présente son profil, ses compétences, ses services, trois projets principaux, deux missions d’appui et une sélection de quatre créations graphiques.

## Stack

- Angular 21 avec composants standalone
- TypeScript
- Tailwind CSS 4 et CSS natif
- Vitest
- pnpm

## Développement local

Prérequis : Node.js 20.19 ou version LTS plus récente, et pnpm 10.

```bash
pnpm install
pnpm start
```

Le site est alors disponible sur `http://localhost:4200`.

## Vérification

```bash
pnpm test:ci
pnpm format:check
pnpm build
```

Le build de production est généré dans `dist/portfolio/browser`.

## Déploiement Vercel

Le fichier `vercel.json` configure la commande de build, le dossier de sortie et le repli de toutes les routes vers Angular. Après avoir relié ce dépôt à Vercel, aucun paramètre supplémentaire n’est nécessaire pour lancer le premier build.

Avant la mise en ligne définitive, renseigner les contenus encore absents :

- adresse e-mail professionnelle et numéro WhatsApp ;
- profils LinkedIn, GitHub ou autres réseaux retenus ;
- destination réelle du formulaire de contact ;
- CV téléchargeable ;
- captures, résultats, périodes et liens publics manquants pour les projets ;
- domaine de production, puis URL absolue du sitemap et des métadonnées sociales si nécessaire.

Le formulaire reste volontairement en mode informatif tant qu’aucune destination d’envoi vérifiée n’est fournie. Aucun contenu de contact ou résultat de projet n’est inventé.
