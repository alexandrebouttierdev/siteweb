import { ogImage, OG_SIZE } from '@/lib/og';
import { getProject, PROJECTS } from '@/lib/projects';

export const alt = 'Projet — Alexandre Bouttier';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug)!;
  return ogImage({
    eyebrow: `${p.idx} · ${p.platforms}`,
    title: p.name,
    subtitle: p.tagline,
    footer: `${p.status} · ${p.year}`,
  });
}
