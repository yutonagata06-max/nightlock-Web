// Variation A · companion screen — 翌朝のふりかえり (morning recap).
// Reads back last night gently; one soft tap, no pressure. Dawn-tinted.
const { useState: useStateM } = React;

const MR_MORNING = ['すっきり', 'ふつう', 'まだ重い'];

function RecapRow({ label, value, hue }) {
  const c = window.NL.color;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: `1px solid ${c.hairline}` }}>
      <span style={{ width: 64, fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, flexShrink: 0 }}>{label}</span>
      {hue && <span style={{ width: 9, height: 9, borderRadius: 99, background: hue, flexShrink: 0 }} />}
      <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>{value}</span>
    </div>
  );
}

function MorningRecap({ accent = 'amber' }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const [feel, setFeel] = useStateM(null);
  const [done, setDone] = useStateM(false);

  if (done) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '64px 24px 40px', animation: `nlFade 600ms ${window.NL.ease} both` }}>
        <div style={{ width: 72, height: 72, borderRadius: 99, marginBottom: 28, background: `radial-gradient(circle at 50% 60%, ${ac.main}66, transparent 70%)` }} />
        <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.6 }}>いってらっしゃい。</h1>
        <p style={{ margin: '16px 0 0', maxWidth: 250, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>夜はちゃんと、閉じられた。<br/>今日のことは、今日でいい。</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 24px 0' }}>
      <div style={{ paddingTop: 8, animation: `nlFade 600ms ${window.NL.ease} both` }}>
        <p style={{ margin: '0 0 6px', fontFamily: window.NL.latin, fontSize: window.NL.fs.xs, letterSpacing: 3, color: c.textTertiary, textTransform: 'uppercase' }}>Mon · 6/2 · 7:24</p>
        <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>おはよう。</h1>
        <p style={{ margin: '12px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>昨夜のあなたが、ここに残していったもの。</p>
      </div>

      <div style={{ marginTop: 28, padding: '4px 20px 6px', background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, animation: `nlStepIn 460ms ${window.NL.ease} both` }}>
        <RecapRow label="きもち" value="さみしい" hue="#7E89C0" />
        <RecapRow label="ねむり" value="24:00 に眠るつもりだった" />
        <div style={{ padding: '16px 0 18px' }}>
          <span style={{ display: 'block', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, marginBottom: 8 }}>ひとこと</span>
          <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary, lineHeight: 1.7 }}>「眠れなくても、ここに来られたからよし。」</p>
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <h2 style={{ margin: '0 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary }}>今朝の体は、どう?</h2>
        <div style={{ display: 'flex', gap: 10 }}>
          {MR_MORNING.map(m => (
            <button key={m} onClick={() => setFeel(m)} style={{
              flex: 1, minHeight: 48, borderRadius: window.NL.radius.chip,
              border: `1px solid ${feel === m ? ac.main : c.hairline}`,
              background: feel === m ? ac.soft : c.bgSurface,
              color: feel === m ? c.textPrimary : c.textSecondary,
              fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, cursor: 'pointer',
              transition: 'none',
            }}>{m}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <div style={{ paddingBottom: 40, paddingTop: 16 }}>
        <button onClick={() => setDone(true)} style={{
          width: '100%', minHeight: 54, borderRadius: window.NL.radius.control, border: 'none',
          background: ac.main, color: ac.ink, fontFamily: window.NL.jp, fontSize: window.NL.fs.md,
          fontWeight: 500, cursor: 'pointer', letterSpacing: 0.5,
        }}>今日をはじめる</button>
      </div>
    </div>
  );
}

window.MorningRecap = MorningRecap;
