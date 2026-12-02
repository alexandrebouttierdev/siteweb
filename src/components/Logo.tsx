/** Tuile « AB » avec curseur de terminal et voyant. */
export function LogoMark({ size = 38 }: { size?: number }) {
  const big = size >= 36;
  return (
    <span
      aria-hidden="true"
      style={{
        position: 'relative',
        flex: 'none',
        width: size,
        height: size,
        borderRadius: big ? 11 : 9,
        display: 'grid',
        placeItems: 'center',
        background: 'linear-gradient(160deg,#18202d,#0c1017)',
        border: '1px solid #2f3d55',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.06),0 0 0 4px rgba(105,168,255,.07)',
      }}
    >
      <span style={{ display: 'flex', alignItems: 'flex-end', gap: 2, lineHeight: 1 }}>
        <span style={{ fontSize: big ? 16 : 13, fontWeight: 800, letterSpacing: '-.08em', color: '#edf2f8' }}>AB</span>
        <span style={{ width: 6, height: 3, marginBottom: 2, borderRadius: 1, background: '#66e0d1', animation: 'blink 1.1s steps(1) infinite' }} />
      </span>
      <span
        style={{ position: 'absolute', top: 5, right: 5, width: 5, height: 5, borderRadius: '50%', background: '#69a8ff', boxShadow: '0 0 6px rgba(105,168,255,.7)' }}
      />
    </span>
  );
}
