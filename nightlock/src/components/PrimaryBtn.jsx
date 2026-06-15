import { theme as t } from '../theme.js';

export function PrimaryBtn({ children, onClick, disabled, ac }) {
  const c = t.color;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: '100%', minHeight: 54, borderRadius: t.radius.control, border: 'none',
      background: disabled ? c.bgSurface : ac.main,
      color: disabled ? c.textTertiary : ac.ink,
      fontFamily: t.jp, fontSize: t.fs.md, fontWeight: 500,
      cursor: disabled ? 'default' : 'pointer', letterSpacing: 0.5,
    }}>{children}</button>
  );
}
