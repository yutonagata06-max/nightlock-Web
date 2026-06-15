import { useState } from 'react';
import { theme as t } from '../theme.js';
import { PrimaryBtn } from '../components/PrimaryBtn.jsx';

const MR_MORNING = ['すっきり', 'ふつう', 'まだ重い'];

function RecapRow({ label, value, hue }) {
  const c = t.color;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: `1px solid ${c.hairline}` }}>
      <span style={{ width: 64, fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary, flexShrink: 0 }}>{label}</span>
      {hue && <span style={{ width: 9, height: 9, borderRadius: 99, background: hue, flexShrink: 0 }} />}
      <span style={{ fontFamily: t.jp, fontSize: t.fs.md, color: c.textPrimary }}>{value}</span>
    </div>
  );
}

export default function MorningRecap({ accent = 'amber' }) {
  const c = t.color;
  const ac = t.accents[accent] || t.accents.amber;
  const [feel, setFeel] = useState(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '64px 24px 40px', animation: `nlFade 600ms ${t.ease} both` }}>
        <div style={{ width: 72, height: 72, borderRadius: 99, marginBottom: 28, background: `radial-gradient(circle at 50% 60%, ${ac.main}66, transparent 70%)` }} />
        <h1 style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.6 }}>いってらっしゃい。</h1>
        <p style={{ margin: '16px 0 0', maxWidth: 250, fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>夜はちゃんと、閉じられた。<br/>今日のことは、今日でいい。</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 24px 0' }}>
      <div style={{ paddingTop: 8, animation: `nlFade 600ms ${t.ease} both` }}>
        <p style={{ margin: '0 0 6px', fontFamily: t.latin, fontSize: t.fs.xs, letterSpacing: 3, color: c.textTertiary, textTransform: 'uppercase' }}>Mon · 6/2 · 7:24</p>
        <h1 style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>おはよう。</h1>
        <p style={{ margin: '12px 0 0', fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>昨夜のあなたが、ここに残していったもの。</p>
      </div>

      <div style={{ marginTop: 28, padding: '4px 20px 6px', background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}`, animation: `nlStepIn 460ms ${t.ease} both` }}>
        <RecapRow label="きもち" value="さみしい" hue="#7E89C0" />
        <RecapRow label="ねむり" value="24:00 に眠るつもりだった" />
        <div style={{ padding: '16px 0 18px' }}>
          <span style={{ display: 'block', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 8 }}>ひとこと</span>
          <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.md, color: c.textPrimary, lineHeight: 1.7 }}>「眠れなくても、ここに来られたからよし。」</p>
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <h2 style={{ margin: '0 0 16px', fontFamily: t.jp, fontSize: t.fs.md, fontWeight: 500, color: c.textPrimary }}>今朝の体は、どう?</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          {MR_MORNING.map(m => (
            <button key={m} onClick={() => setFeel(m)} style={{
              flex: 1, minHeight: 48, borderRadius: t.radius.chip,
              border: `1px solid ${feel === m ? ac.main : c.hairline}`,
              background: feel === m ? ac.soft : c.bgSurface,
              color: feel === m ? c.textPrimary : c.textSecondary,
              fontFamily: t.jp, fontSize: t.fs.sm, cursor: 'pointer',
            }}>{m}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ paddingBottom: 40, paddingTop: 16 }}>
        <PrimaryBtn ac={ac} onClick={() => setDone(true)}>今日をはじめる</PrimaryBtn>
      </div>
    </div>
  );
}
