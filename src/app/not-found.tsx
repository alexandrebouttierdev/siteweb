import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { ProjectHeader } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Page introuvable',
  description: undefined,
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ProjectHeader />
      <main id="contenu" style={{ flex: 1, width: 'min(1160px,calc(100% - 40px))', margin: '0 auto', padding: 'clamp(56px,10vw,120px) 0' }}>
        <p style={{ margin: 0, color: '#66e0d1', font: '500 .72rem var(--font-mono)', letterSpacing: '.12em' }}>ERREUR 404</p>
        <h1 style={{ fontSize: 'clamp(2.4rem,6vw,4.4rem)', letterSpacing: '-.07em', lineHeight: 1.05, margin: '14px 0 18px' }}>
          Cette page n&apos;existe pas.
        </h1>
        <p style={{ margin: '0 0 28px', color: '#9aa6b7', fontFamily: 'var(--font-mono)', fontSize: '.85rem' }}>
          <span style={{ color: '#66e0d1' }}>$</span> curl -I {'<page>'} → 404 Not Found
        </p>
        <Link href="/" className="h-primary" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 18px', borderRadius: 999, background: '#69a8ff', color: '#08111c', fontWeight: 700, fontSize: '.84rem' }}>
          Retour à l&apos;accueil →
        </Link>
      </main>
      <Footer />
    </div>
  );
}
