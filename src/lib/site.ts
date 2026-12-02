/**
 * Chemin de base du site (ex. « /siteweb » sur GitHub Pages sans domaine personnalisé, « » sinon).
 * Fourni au build par le workflow GitHub Actions (actions/configure-pages).
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');

/** URL publique complète du site, chemin de base inclus, sans « / » final. */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alexandrebouttier.fr').replace(/\/$/, '');

export const SITE = {
  url: SITE_URL,
  name: 'Alexandre Bouttier',
  title: 'Alexandre Bouttier — Systèmes, Réseaux & DevOps',
  shortTitle: 'Alexandre Bouttier',
  description:
    "Alexandre Bouttier, Technicien Systèmes & Réseaux en formation à l'ENI Rennes, orientation DevOps et Cloud. Développeur web et mobile de métier depuis six ans. Recherche de stage TSSR du 30 mars au 21 mai 2027.",
  jobTitle: 'Technicien Supérieur Systèmes et Réseaux (en formation) · DevOps',
  email: 'alexandrebouttier@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alexandrebouttier/',
  github: 'https://github.com/alexandrebouttierdev',
  city: 'Rennes',
  region: 'Bretagne',
  country: 'FR',
  cv: `${BASE_PATH}/cv-alexandre-bouttier.pdf`,
  locale: 'fr_FR',
  themeColor: '#0b0d12',
} as const;

/** Préfixe un fichier de `public/` (ou une route générée) avec le chemin de base. */
export const asset = (path: string) => `${BASE_PATH}${path}`;

/** URL absolue d'une page du site (chemin relatif à la racine du site, ex. « /projets/x »). */
export const absoluteUrl = (path = '/') => `${SITE.url}${withTrailingSlash(path)}`;

/** Les pages sont exportées en « dossier/index.html » : leurs URL finissent par « / ». */
function withTrailingSlash(path: string) {
  const [p, hash] = path.split('#');
  const s = p.endsWith('/') || /\.[a-z0-9]+$/i.test(p) ? p : `${p}/`;
  return hash === undefined ? s : `${s}#${hash}`;
}

/** URL absolue d'un fichier déjà préfixé par `asset()`. */
export const absoluteAssetUrl = (src: string) => new URL(src, `${SITE.url}/`).toString();
