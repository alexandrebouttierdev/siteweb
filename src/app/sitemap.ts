import type { MetadataRoute } from 'next';
import { PROJECTS, projectPath } from '@/lib/projects';
import { absoluteAssetUrl, absoluteUrl, asset } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...PROJECTS.map((p) => ({
      url: absoluteUrl(projectPath(p.slug)),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [absoluteAssetUrl((p.shots?.[0] ?? p.phones?.[0])?.src ?? asset('/og.png'))],
    })),
  ];
}

export const dynamic = 'force-static';
