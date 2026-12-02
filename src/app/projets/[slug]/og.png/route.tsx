import { ogImage } from '@/lib/og';
import { getProject, PROJECTS } from '@/lib/projects';

// Une image de partage par projet, exportée en fichier statique « projets/<slug>/og.png ».
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug)!;
  return ogImage({
    eyebrow: `${p.idx} · ${p.platforms}`,
    title: p.name,
    subtitle: p.tagline,
    footer: `${p.status} · ${p.year}`,
  });
}
