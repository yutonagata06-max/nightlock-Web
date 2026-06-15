// pod — current pod (しずく tonight) + other themed pods you can switch to.
const { useState: useStatePods } = React;

const ALL_PODS = [
  { key: 'mind', name: 'しずく', theme: '考えすぎて眠れない', members: 6, here: 4, current: true },
  { key: 'late', name: 'みなも', theme: '夜更かしを減らしたい', members: 6, here: 3 },
  { key: 'sns',  name: 'よあけ', theme: 'スマホを置いて眠りたい', members: 8, here: 5 },
  { key: 'morning', name: 'あさぎ', theme: '朝型に戻したい', members: 4, here: 2 },
];

const SHIZUKU_FACES = [
  { n: 'み', hue: '#7FA98C', in: true }, { n: 'K', hue: '#8390A8', in: true },
  { n: 'ゆ', hue: '#B89A6A', in: false }, { n: 'R', hue: '#7E89C0', in: true },
  { n: 'あ', hue: '#C08071', in: false }, { n: 'と', hue: '#7FA98C', in: true },
];

function PodsScreen({ accent = 'amber' }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const [current, setCurrent] = useStatePods('mind');
  const cur = ALL_PODS.find(p => p.key === current);
  const others = ALL_PODS.filter(p => p.key !== current);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <div style={{ padding: '58px 22px 28px' }}>
        <h1 style={{ margin: '0 0 18px', fontFamily: window.NL.jp, fontSize: window.NL.fs.lg, fontWeight: 500, color: c.textPrimary, letterSpacing: 0.5 }}>pod</h1>

        {/* current pod */}
        <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${ac.main}55`, padding: 20, marginBottom: 22 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
            <span style={{ fontFamily: window.NL.jp, fontSize: 11, color: ac.main }}>いま入っている pod</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <h2 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary }}>{cur.name}</h2>
            <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>{cur.theme}</span>
          </div>
          <p style={{ margin: '8px 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>今夜 <span style={{ fontFamily: window.NL.latin, color: c.green, fontWeight: 600 }}>{cur.here}</span> 人が来ている · 全 {cur.members} 人</p>

          <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
            {SHIZUKU_FACES.map((f, i) => (
              <div key={i} style={{ position: 'relative', width: 40, height: 40 }}>
                <div style={{ width: 40, height: 40, borderRadius: 99, background: f.in ? f.hue : 'transparent', border: f.in ? 'none' : `1.5px dashed ${c.textTertiary}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 14, fontWeight: 500, color: f.in ? '#10151E' : c.textTertiary, opacity: f.in ? 1 : 0.55 }}>{f.n}</div>
                {f.in && <span style={{ position: 'absolute', bottom: -1, right: -1, width: 11, height: 11, borderRadius: 99, background: c.green, border: `2px solid ${c.bgSurface}` }} />}
              </div>
            ))}
          </div>

          <button style={{ width: '100%', minHeight: 48, borderRadius: window.NL.radius.control, border: 'none', background: ac.main, color: ac.ink, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, fontWeight: 500, cursor: 'pointer' }}>今夜の {cur.name} を見る</button>
        </div>

        {/* switch */}
        <p style={{ margin: '0 0 6px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary }}>ほかの pod に移る</p>
        <p style={{ margin: '0 0 14px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, lineHeight: 1.6 }}>いつでも変えられます。合わないと感じたら、そっと移っていい。</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {others.map(p => (
            <div key={p.key} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}` }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: '0 0 3px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>{p.name}</p>
                <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>{p.theme} · {p.members}人</p>
              </div>
              <button onClick={() => setCurrent(p.key)} style={{ flexShrink: 0, minHeight: 38, padding: '0 16px', borderRadius: 99, border: `1px solid ${c.hairline}`, background: c.bgElevated, color: c.textSecondary, fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, cursor: 'pointer' }}>移る</button>
            </div>
          ))}
        </div>

        <p style={{ margin: '24px 0 0', textAlign: 'center', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, lineHeight: 1.7 }}>pod は最大 8 人の小さな集まり。<br/>名前も顔も、出さなくていい。</p>
      </div>
    </div>
  );
}

window.PodsScreen = PodsScreen;
