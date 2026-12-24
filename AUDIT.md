# Vérification du portfolio — 24 décembre 2026

Les corrections sont locales. Aucun déploiement, push, changement DNS, hébergement ou messagerie,
ni envoi de message n’a été effectué. Le fichier XMP non suivi préexistant a été conservé.

## Corrections et fichiers

| Périmètre                      | Fichiers modifiés ou ajoutés                                                                                                                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identité AM                    | `public/favicon.ico`, `public/favicon.svg`, `public/apple-touch-icon.png`, `public/site.webmanifest`, `src/index.html`                                                                                       |
| Coordonnées et positionnement  | `src/app/data/contact.data.ts`, `services.data.ts`, `projects.data.ts`, `src/app/core/models/portfolio-project.model.ts`                                                                                     |
| Accueil et services            | `src/app/features/home/components/hero-section/hero-section.html`, `hero-section.css`, `src/app/features/home/components/services-section/services-section.html`                                             |
| SEO                            | `src/app/data/seo.data.ts`, `src/app/core/services/seo.service.ts`, `src/app/app.routes.ts`, `public/robots.txt`, `public/sitemap.xml`                                                                       |
| Études de cas et ancres        | `src/app/features/projects/project-detail-page.ts`, `project-detail-page.html`, `projects-page.ts`, `projects-page.html`                                                                                     |
| Clavier et fenêtres graphiques | `src/app/layout/header/header.ts`, `src/app/layout/main-layout/main-layout.ts`, `main-layout.html`, `src/app/features/projects/components/graphic-work-card/graphic-work-card.html`, `graphic-work-card.css` |
| Build et documentation         | `scripts/generate-route-metadata.mjs`, `scripts/verify-build.mjs`, `package.json`, `README.md`, `AUDIT.md`                                                                                                   |

- Contact public centralisé : `contact@ackeem.dev`. WhatsApp conservé : `https://wa.me/243970228283`.
- Titre professionnel conservé ; description demandée et CTA « Discuter de mon projet » intégrés.
- Cinq services avec bénéfices concrets : sites, messagerie/domaines, digitalisation, UI/UX, graphisme.
- Tous les projets et visuels conservés. Les études de cas présentent désormais contexte et besoin,
  puis rôle, contributions et technologies. CINOLU est identifié comme contribution collective chez
  CINOLU et InfoQuiz comme projet académique. Les missions Ukamili restent des contributions partielles.
- Canonical, Open Graph, Twitter, sitemap et Person utilisent `https://www.ackeem.dev`.
- Métadonnées spécifiques générées dans le HTML des cinq routes pour les robots de partage social ;
  même contenu de métadonnées lors des navigations Angular et après actualisation.
- Correction des ancres de Réalisations, qui renvoyaient à l’accueil à cause de `<base href="/">`.
- Correction du lien d’évitement, du parcours Tab du menu mobile et de son retour de focus.
- Fermeture des fenêtres graphiques accessible en haut sur mobile ; Échap et retour de focus conservés.
- Numéros de domaines dans le hero passés au bleu existant pour améliorer leur contraste sur fond clair.

## Résultats réels

| Contrôle                                 | Résultat                                                                                     |
| ---------------------------------------- | -------------------------------------------------------------------------------------------- |
| `pnpm typecheck`                         | Réussi                                                                                       |
| `pnpm format:check`                      | Réussi                                                                                       |
| `pnpm build`                             | Réussi, budgets respectés                                                                    |
| `pnpm verify:build`                      | Réussi : 5 routes, titres uniques, canonical, images sociales, coordonnées et icônes         |
| Tests unitaires / lint                   | Aucun runner de tests unitaires ni commande lint configurés ; Prettier contrôle le formatage |
| Chrome, 360 / 390 / 768 / 1024 / 1440 px | 5 pages × 5 largeurs, aucun débordement horizontal détecté                                   |
| H1 et images                             | Un H1 par page testée, attributs alt et dimensions présents, aucune image cassée détectée    |
| Console et réseau locaux                 | Aucune exception JavaScript ni réponse HTTP en erreur pendant le parcours                    |
| Navigation                               | 16 liens internes distincts contrôlés, ancres corrigées et cibles présentes                  |
| Menu mobile                              | Ouverture, focus initial, boucle Tab, fermeture Échap vérifiés                               |
| Fenêtres graphiques                      | 4 ouvertures/fermetures par bouton ; Échap et retour de focus vérifiés                       |
| CTA contact                              | Arrivée sur `/#contact`, section visible sous l’en-tête                                      |
| Mouvement réduit                         | Défilement automatique et animation du hero désactivée avec la préférence système            |
| Projet inconnu                           | Titre « Projet introuvable » et `noindex, follow` vérifiés dans le navigateur                |
| Favicon                                  | ICO 16/32 px et Apple Touch Icon 180 px validés ; SVG présent                                |
| Image sociale commune                    | `og.png` existe, dimensions vérifiées : 1200 × 630                                           |
| Taille initiale                          | 255,73 Ko bruts ; transfert estimé par Angular : 70,27 Ko                                    |
| Lighthouse                               | Non exécuté : CLI absente. Aucun score annoncé                                               |

Les requêtes HEAD sur le site public, son image sociale, CINOLU, GitHub et Instagram ont répondu 200.
LinkedIn a refusé HEAD (405) : sa disponibilité reste à vérifier dans une session de navigateur.
Le lien WhatsApp a été contrôlé par sa structure et son numéro, sans ouvrir de conversation ni envoyer
de message. Une réponse HTTP 200 sur un réseau social ne confirme pas l’identité du profil.

## Ressources et limites

Le portrait visible utilise déjà un WebP de 154 186 octets, chargé en priorité. Les cartes hors écran
utilisent le chargement différé ; les planches complètes ne sont insérées qu’à l’ouverture des fenêtres.
Les images possèdent des dimensions explicites. Les deux PNG de portrait anciens, plus lourds,
ne sont pas référencés par les composants et n’ont pas été supprimés. Aucune nouvelle dépendance ajoutée.

À confirmer avec le propriétaire : cadre professionnel d’Afrimmo, rattachement des missions Ukamili,
et technologies déclarées des projets tiers. Le dépôt contient leurs descriptions et captures, pas
leurs sources ; les déclarations existantes ont été conservées sans ajouter de résultat chiffré.
Aucun résultat commercial ou indicateur de performance client n’est inventé.

Les métadonnées sont statiques dans le build, mais le corps des pages reste rendu par Angular côté
navigateur. Un prérendu complet du contenu et une mesure Lighthouse mobile/desktop restent possibles
ultérieurement. Le comportement des routes sur l’hébergement réel devra être revérifié après un
déploiement autorisé ; la réécriture Vercel existante est conservée.

## Vérifier localement

```sh
pnpm start
```

Ouvrir `http://localhost:4200`, puis `/projets` et les trois études de cas ; tester leurs actualisations,
le menu mobile, les fenêtres graphiques et le CTA contact.

```sh
pnpm typecheck
pnpm format:check
pnpm build
pnpm verify:build
```

Les HTML propres à chaque route sont générés dans `dist/portfolio/browser` par `pnpm build`.
Le serveur de développement n’exécute pas cette étape : inspecter ces fichiers pour vérifier les
métadonnées sans JavaScript. Les captures et le relevé Chrome de cette session sont dans `tmp/`
(dossier ignoré par Git).
