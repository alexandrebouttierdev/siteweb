import type { MetadataRoute } from 'next';
import { PROJECTS, projectPath } from '@/lib/projects';
import { absoluteAssetUrl, absoluteUrl, asset } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/') },
    ...PROJECTS.map((p) => ({
      url: absoluteUrl(projectPath(p.slug)),
      images: [absoluteAssetUrl((p.shots?.[0] ?? p.phones?.[0])?.src ?? asset('/og.png'))],
    })),
  ];
}

export const dynamic = 'force-static';
