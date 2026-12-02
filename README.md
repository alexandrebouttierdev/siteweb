# alexandrebouttier.fr

Portfolio d'Alexandre Bouttier : Systèmes, Réseaux & DevOps. Next.js 16 (App Router), TypeScript, exporté en site statique et déployé sur GitHub Pages.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # export statique dans out/ (toutes les pages sont pré-rendues)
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
    icon.svg
    apple-touch-icon.png/   icône iOS générée au build
    og.png/, projets/[slug]/og.png/
                            visuels de partage 1200×630 générés au build (accueil + chaque projet)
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
- Images WebP servies par `next/image` (dimensions fixées, chargement différé ; pas d'optimisation à la volée sur GitHub Pages)
- Polices locales préchargées, sans requête vers Google Fonts
- Zones tactiles de 44 px minimum, menu mobile accessible au clavier (Échap pour fermer)
- Animations désactivées si l'utilisateur préfère réduire les mouvements

## Déploiement sur GitHub Pages

Chaque push sur `main` lance le workflow `.github/workflows/deploy.yml` : `next build` produit un export statique dans `out/`, publié sur GitHub Pages.

- Réglage unique : Settings → Pages → Source : **GitHub Actions**.
- Sans domaine personnalisé, le site est servi sur `https://alexandrebouttierdev.github.io/siteweb/`. Le chemin de base (`/siteweb`) et l'URL publique sont fournis automatiquement au build par `actions/configure-pages` (variables `NEXT_PUBLIC_BASE_PATH` et `NEXT_PUBLIC_SITE_URL`).
- Pour utiliser `www.alexandrebouttier.fr` : ajouter chez le registrar un enregistrement `CNAME www → alexandrebouttierdev.github.io`, puis saisir le domaine dans Settings → Pages → Custom domain et cocher « Enforce HTTPS ». Relancer ensuite le workflow : le chemin de base devient vide et les URL canoniques pointent vers le domaine.
- Tester l'export localement avec le même chemin que sur GitHub Pages :
  `NEXT_PUBLIC_BASE_PATH=/siteweb npm run build`, puis servir le dossier parent de `out/` renommé en `siteweb/`.
- Les fichiers de `public/` ou les liens écrits en dur doivent passer par `asset()` (`src/lib/site.ts`) pour inclure le chemin de base. Les `<Link>` de Next.js l'ajoutent tout seuls.
- GitHub Pages ne permet pas d'en-têtes HTTP personnalisés ni de redirections côté serveur : les anciennes adresses `/Portfolio.dc.html` et `/projet` redirigent via de petites pages HTML dans `public/`.

## À faire

- Déposer le CV dans `public/cv-alexandre-bouttier.pdf` (les boutons « Télécharger mon CV » pointent dessus).
- Compléter le bloc « [ À compléter : stockage, plan d'adressage, identifiants des VLAN ] » dans `src/app/page.tsx`.
