import type { MetadataRoute } from 'next';
import { asset, SITE } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.title,
    short_name: 'A. Bouttier',
    description: SITE.description,
    lang: 'fr',
    start_url: asset('/'),
    display: 'standalone',
    background_color: SITE.themeColor,
    theme_color: SITE.themeColor,
    icons: [
      { src: asset('/icon.svg'), type: 'image/svg+xml', sizes: 'any' },
      { src: asset('/apple-touch-icon.png'), type: 'image/png', sizes: '180x180' },
    ],
  };
}

export const dynamic = 'force-static';
