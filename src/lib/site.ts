export const SITE = {
  url: 'https://www.alexandrebouttier.fr',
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
  cv: '/cv-alexandre-bouttier.pdf',
  locale: 'fr_FR',
  themeColor: '#0b0d12',
} as const;

export const absoluteUrl = (path = '/') => new URL(path, SITE.url).toString();
