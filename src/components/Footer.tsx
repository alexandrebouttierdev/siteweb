import Link from 'next/link';
import { SITE } from '@/lib/site';
import { LogoMark } from './Logo';

export function Footer({ home = false }: { home?: boolean }) {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,.07)', padding: '24px 0', color: '#9aa6b7', fontSize: '.75rem' }}>
      <div
        style={{ width: 'min(1160px,calc(100% - 40px))', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px 20px', alignItems: 'center' }}
      >
        <LogoMark size={32} />
        <span>Alexandre Bouttier · Rennes, France</span>
        <a href={`mailto:${SITE.email}`} className="h-link" style={{ color: '#9aa6b7' }}>
          {SITE.email}
        </a>
        <span>© 2026 · Logos : Simple Icons (CC0), marques de leurs propriétaires</span>
        {home ? (
          <a href="#accueil" className="h-link" style={{ color: '#9aa6b7' }}>
            Retour en haut ↑
          </a>
        ) : (
          <Link href="/" className="h-link" style={{ color: '#9aa6b7' }}>
            Accueil ↑
          </Link>
        )}
      </div>
    </footer>
  );
}
