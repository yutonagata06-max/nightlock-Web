export function Breath({ tint, idle = false }) {
  return (
    <div style={{ width: 96, height: 96, margin: idle ? '0 auto 32px' : '0 0 36px', position: 'relative' }}>
      <div className="nl-breath" style={{ position: 'absolute', inset: 0, borderRadius: 99, background: `radial-gradient(circle at 50% 50%, ${tint}55, transparent 70%)` }} />
      <div style={{ position: 'absolute', inset: 30, borderRadius: 99, border: `1px solid ${tint}`, opacity: 0.5 }} />
    </div>
  );
}
