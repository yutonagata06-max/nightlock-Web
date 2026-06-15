// Pod view — 「しずく」の今夜. Presence, not performance.
// No ranking, no streaks-vs-others. Only "来た / まだ" + a non-verbal wave.
const { useState: useStateP } = React;

const POD_TONIGHT = [
  { id: 'mi', n: 'み', hue: '#7FA98C', in: true,  at: '22:48', mood: 'calm',   moodLabel: '穏やか' },
  { id: 'k',  n: 'K', hue: '#8390A8', in: true,  at: '23:02', mood: 'foggy',  moodLabel: 'もやもや' },
  { id: 'yu', n: 'ゆ', hue: '#B89A6A', in: false, at: null,   mood: null,     moodLabel: null },
  { id: 'r',  n: 'R', hue: '#7E89C0', in: true,  at: '23:10', mood: 'lonely', moodLabel: 'さみしい' },
  { id: 'a',  n: 'あ', hue: '#C08071', in: false, at: null,   mood: null,     moodLabel: null },
  { id: 'to', n: 'と', hue: '#7FA98C', in: true,  at: '23:21', mood: 'tired',  moodLabel: '疲れた' },
];

function PodView({ accent = 'amber' }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const [waved, setWaved] = useStateP({});
  const here = POD_TONIGHT.filter(p => p.in);
  const away = POD_TONIGHT.filter(p => !p.in);
  const wave = (id) => setWaved(w => ({ ...w, [id]: !w[id] }));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <div style={{ padding: '58px 22px 40px' }}>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.lg, fontWeight: 500, color: c.textPrimary, letterSpacing: 0.5 }}>しずく</h1>
          <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>考えすぎて眠れない pod</span>
        </div>
        <p style={{ margin: '8px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>今夜、<span style={{ fontFamily: window.NL.latin, color: c.green, fontWeight: 600 }}>{here.length}</span> 人が来ている。あなたも、ここにいる。</p>

        {/* presence ring */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '22px 0 26px' }}>
          {POD_TONIGHT.map(p => (
            <div key={p.id} style={{ position: 'relative', width: 46, height: 46 }}>
              <div style={{
                width: 46, height: 46, borderRadius: 99,
                background: p.in ? p.hue : 'transparent',
                border: p.in ? 'none' : `1.5px dashed ${c.textTertiary}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: window.NL.jp, fontSize: 16, fontWeight: 500,
                color: p.in ? '#10151E' : c.textTertiary, opacity: p.in ? 1 : 0.55,
              }}>{p.n}</div>
              {p.in && <span style={{ position: 'absolute', bottom: -1, right: -1, width: 13, height: 13, borderRadius: 99, background: c.green, border: `2.5px solid ${c.bgBase}` }} />}
            </div>
          ))}
          {/* me */}
          <div style={{ position: 'relative', width: 46, height: 46 }}>
            <div style={{ width: 46, height: 46, borderRadius: 99, background: ac.main, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 16, fontWeight: 500, color: ac.ink }}>私</div>
            <span style={{ position: 'absolute', bottom: -1, right: -1, width: 13, height: 13, borderRadius: 99, background: c.green, border: `2.5px solid ${c.bgBase}` }} />
          </div>
        </div>

        {/* here tonight */}
        <p style={{ margin: '0 0 12px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, letterSpacing: 1, color: c.textTertiary }}>今夜ここにいる人</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {here.map(p => {
            const w = waved[p.id];
            return (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}` }}>
                <div style={{ width: 38, height: 38, borderRadius: 99, background: p.hue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 15, fontWeight: 500, color: '#10151E', flexShrink: 0 }}>{p.n}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 99, background: ({ calm:'#7FA98C', foggy:'#8390A8', lonely:'#7E89C0', tired:'#B89A6A' })[p.mood], flexShrink: 0 }} />
                    <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary }}>{p.moodLabel}</span>
                  </div>
                  <span style={{ display: 'block', marginTop: 3, fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}><span style={{ fontFamily: window.NL.latin }}>{p.at}</span> に来た</span>
                </div>
                <button onClick={() => wave(p.id)} aria-pressed={w} style={{
                  display: 'flex', alignItems: 'center', gap: 7, height: 38, padding: '0 14px',
                  borderRadius: 99, cursor: 'pointer',
                  border: `1px solid ${w ? ac.main : c.hairline}`,
                  background: w ? ac.soft : c.bgElevated,
                  color: w ? ac.main : c.textSecondary, fontFamily: window.NL.jp, fontSize: window.NL.fs.xs,
                }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 11V6.5a1.5 1.5 0 0 0-3 0V10M15 10V5a1.5 1.5 0 0 0-3 0v5M12 10V6a1.5 1.5 0 0 0-3 0v6M9 11V8.5a1.5 1.5 0 0 0-3 0V14c0 3.3 2.7 6 6 6h1.2a5 5 0 0 0 4.6-3l1-2.4a1.6 1.6 0 0 0-2.9-1.3"/>
                  </svg>
                  {w ? '振った' : 'そっと手を振る'}
                </button>
              </div>
            );
          })}
        </div>

        {/* still away — no pressure, no nudge */}
        {away.length > 0 && (
          <div style={{ marginTop: 22 }}>
            <p style={{ margin: '0 0 12px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, letterSpacing: 1, color: c.textTertiary }}>まだ来ていない人</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: 'transparent', borderRadius: window.NL.radius.card, border: `1px dashed ${c.hairline}` }}>
              <div style={{ display: 'flex' }}>
                {away.map((p, i) => (
                  <div key={p.id} style={{ width: 34, height: 34, borderRadius: 99, border: `1.5px dashed ${c.textTertiary}`, marginLeft: i === 0 ? 0 : -8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 13, color: c.textTertiary, background: c.bgBase, opacity: 0.6 }}>{p.n}</div>
                ))}
              </div>
              <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, lineHeight: 1.6 }}>そっとしておこう。来ない夜があってもいい。</p>
            </div>
          </div>
        )}

        {/* closing line */}
        <p style={{ margin: '28px 0 0', textAlign: 'center', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.8 }}>声をかけなくていい。<br/>同じ夜にいることが、もう支え。</p>
      </div>
    </div>
  );
}

window.PodView = PodView;
