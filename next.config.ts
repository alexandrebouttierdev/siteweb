import type { NextConfig } from 'next';

/**
 * Export 100 % statique pour GitHub Pages.
 * NEXT_PUBLIC_BASE_PATH vaut « /siteweb » quand le site est servi sur
 * <utilisateur>.github.io/siteweb, et « » avec un domaine personnalisé
 * (valeur fournie par actions/configure-pages dans le workflow).
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // Pas de serveur d'optimisation d'images sur GitHub Pages : les WebP sont servis tels quels.
    unoptimized: true,
  },
};

export default nextConfig;
