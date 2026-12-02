import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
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
    size,
  );
}
