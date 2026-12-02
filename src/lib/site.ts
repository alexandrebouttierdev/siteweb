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
  /** Version courte (≤ 160 caractères) pour la balise meta description et les aperçus de partage. */
  metaDescription:
    'Technicien systèmes & réseaux en formation à l\'ENI Rennes, orienté DevOps. Six ans de développement web et mobile. Stage TSSR du 30 mars au 21 mai 2027.',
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

/** Coupe un texte à `max` caractères sur une fin de mot, avec « … ». */
export const truncate = (text: string, max = 160) => {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  // De préférence sur une fin de phrase, si elle garde l'essentiel du texte.
  const sentence = t.slice(0, max).lastIndexOf('. ');
  if (sentence >= max * 0.6) return t.slice(0, sentence + 1);
  return `${t.slice(0, max - 1).replace(/[\s,;:.·—-]+\S*$/, '')}…`;
};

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
