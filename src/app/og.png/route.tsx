import { ogImage } from '@/lib/og';

// Généré une fois au build : exporté en fichier statique « og.png » (GitHub Pages).
export const dynamic = 'force-static';

export function GET() {
  return ogImage({
    eyebrow: 'DevOps · Infrastructure · Cloud',
    title: "Du code à l'infrastructure.",
    subtitle: 'Alexandre Bouttier · Technicien Systèmes & Réseaux · Rennes',
    footer: 'Stage TSSR · 30 mars → 21 mai 2027',
  });
}
