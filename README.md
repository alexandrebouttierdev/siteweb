# alexandrebouttier.fr

Portfolio d'Alexandre Bouttier : Systèmes, Réseaux & DevOps. Next.js 16 (App Router), TypeScript, déployé sur Vercel.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production (toutes les pages sont pré-rendues)
npm run typecheck
```

Node.js 20.9 ou plus récent.

## Structure

```
src/
  app/
    layout.tsx              métadonnées globales, polices, lien d'évitement
    page.tsx                page d'accueil (sections, JSON-LD Person)
    projets/[slug]/page.tsx une page statique par projet (JSON-LD SoftwareApplication + fil d'Ariane)
    sitemap.ts, robots.ts, manifest.ts
    icon.svg, apple-icon.tsx
    opengraph-image.tsx     visuels de partage générés au build (accueil + chaque projet)
  components/               en-tête, pied de page, galerie, animations…
  lib/
    site.ts                 URL, e-mail, liens sociaux, chemin du CV
    projects.ts             contenu des 5 projets
    home-data.ts            compétences, parcours, navigation
  fonts/                    Manrope et DM Mono auto-hébergées (licence OFL)
public/
  icons/                    logos Simple Icons (CC0)
  images/projects/          captures d'écran
```

Pour modifier un texte de projet : `src/lib/projects.ts`. Pour ajouter un projet : ajouter une entrée dans `PROJECTS`, ses captures dans `public/images/projects/<slug>/` et leurs dimensions dans `src/lib/images.ts`. La page, le sitemap et l'image de partage sont générés automatiquement.

## SEO

- Pages statiques (SSG) avec titre, description et URL canonique propres à chaque page
- Open Graph et Twitter Cards, avec des images 1200×630 générées au build
- Données structurées schema.org : `Person`, `WebSite`, `ProfilePage`, `ItemList`, `SoftwareApplication`, `BreadcrumbList`
- `sitemap.xml`, `robots.txt`, manifeste web, favicon et icône Apple
- `lang="fr"`, un seul `h1` par page, hiérarchie de titres, textes alternatifs

## Mobile et performances

- Mise en page responsive en CSS (media queries), sans détection JavaScript, donc sans saut au chargement
- Images servies par `next/image` (AVIF/WebP, tailles adaptées à l'écran, chargement différé)
- Polices locales préchargées, sans requête vers Google Fonts
- Zones tactiles de 44 px minimum, menu mobile accessible au clavier (Échap pour fermer)
- Animations désactivées si l'utilisateur préfère réduire les mouvements

## Déploiement sur Vercel

1. Importer le dépôt sur vercel.com : le framework Next.js est détecté automatiquement, aucun réglage n'est nécessaire.
2. Ajouter le domaine `www.alexandrebouttier.fr` dans Settings → Domains, et rediriger `alexandrebouttier.fr` vers `www`.
3. Déclarer le sitemap dans Google Search Console : `https://www.alexandrebouttier.fr/sitemap.xml`.

## À faire

- Déposer le CV dans `public/cv-alexandre-bouttier.pdf` (les boutons « Télécharger mon CV » pointent dessus).
- Compléter le bloc « [ À compléter : stockage, plan d'adressage, identifiants des VLAN ] » dans `src/app/page.tsx`.
