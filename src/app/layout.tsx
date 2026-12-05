import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { OG_ALT, OG_SIZE } from '@/lib/og';
import { asset, SITE } from '@/lib/site';
import './globals.css';

/* Polices auto-hébergées (aucune requête vers Google Fonts, préchargées par Next.js). */
const manrope = localFont({
  src: '../fonts/manrope-latin-wght.woff2',
  weight: '200 800',
  style: 'normal',
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const dmMono = localFont({
  src: [
    { path: '../fonts/dm-mono-latin-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/dm-mono-latin-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s — ${SITE.shortTitle}`,
  },
  description: SITE.metaDescription,
  applicationName: SITE.shortTitle,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [
    'Alexandre Bouttier',
    'technicien systèmes et réseaux',
    'TSSR',
    'stage TSSR Rennes',
    'stage TSSR 2027',
    'DevOps',
    'administrateur systèmes',
    'Linux',
    'Docker',
    'Ansible',
    'OPNsense',
    'CrowdSec',
    'homelab',
    'ENI Rennes',
    'développeur React Native',
    'portfolio',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: '/',
    siteName: SITE.shortTitle,
    title: SITE.title,
    description: SITE.metaDescription,
    images: [{ url: '/og.png', ...OG_SIZE, alt: OG_ALT, type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.metaDescription,
    images: [{ url: '/og.png', alt: OG_ALT }],
  },
  icons: {
    icon: [{ url: asset('/icon.svg'), type: 'image/svg+xml', sizes: 'any' }],
    apple: [{ url: asset('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  formatDetection: { telephone: false, address: false, email: false },
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-js est posé avant le premier affichage : il permet de masquer l'en-tête animé
    // jusqu'au départ des animations (voir globals.css et Motion.tsx).
    <html lang="fr" className={`${manrope.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} />
      </head>
      <body>
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
