import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

/** Visuel de partage (Open Graph / réseaux sociaux) aux couleurs du site. */
export function ogImage({ eyebrow, title, subtitle, footer }: { eyebrow: string; title: string; subtitle: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          color: '#edf2f8',
          background: 'radial-gradient(ellipse at 80% 0%, rgba(52,104,170,.35), transparent 60%), #0b0d12',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(160deg,#18202d,#0c1017)',
              border: '2px solid #2f3d55',
              position: 'relative',
            }}
          >
            <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: -2 }}>AB</span>
            <span style={{ width: 10, height: 5, marginLeft: 3, marginTop: 14, background: '#66e0d1' }} />
            <span style={{ position: 'absolute', top: 9, right: 9, width: 9, height: 9, borderRadius: 5, background: '#69a8ff' }} />
          </div>
          <span style={{ fontSize: 26, color: '#66e0d1', letterSpacing: 4, textTransform: 'uppercase' }}>{eyebrow}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <span style={{ fontSize: 84, fontWeight: 800, letterSpacing: -4, lineHeight: 1.02 }}>{title}</span>
          <span style={{ fontSize: 34, color: '#c4cedb', lineHeight: 1.3, maxWidth: 980 }}>{subtitle}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#9aa6b7' }}>
          <span>alexandrebouttier.fr</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px', borderRadius: 999, background: 'rgba(99,214,161,.15)', color: '#63d6a1' }}>{footer}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

export const OG_ALT = 'Alexandre Bouttier — Systèmes, Réseaux & DevOps';

/** Icône pour l'écran d'accueil iOS (180×180). */
export function appleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(160deg,#18202d,#0c1017)',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
          <span style={{ fontSize: 78, fontWeight: 800, letterSpacing: -6, color: '#edf2f8', lineHeight: 1 }}>AB</span>
          <span style={{ width: 24, height: 11, marginBottom: 10, borderRadius: 3, background: '#66e0d1' }} />
        </div>
        <span style={{ position: 'absolute', top: 26, right: 26, width: 18, height: 18, borderRadius: 9, background: '#69a8ff' }} />
      </div>
    ),
    { width: 180, height: 180 },
  );
}
