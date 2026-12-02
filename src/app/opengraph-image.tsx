import { ogImage, OG_SIZE } from '@/lib/og';

export const alt = 'Alexandre Bouttier — Systèmes, Réseaux & DevOps';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({
    eyebrow: 'DevOps · Infrastructure · Cloud',
    title: "Du code à l'infrastructure.",
    subtitle: 'Alexandre Bouttier · Technicien Systèmes & Réseaux · Rennes',
    footer: 'Stage TSSR · 30 mars → 21 mai 2027',
  });
}
