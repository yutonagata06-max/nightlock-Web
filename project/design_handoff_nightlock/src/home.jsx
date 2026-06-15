// Home / 今夜 — the hub you land on. Tonight's status, comeback nudge,
// 戻ってきた証, recent strip, pod glance. Empty (first-day) variant included.
const { useState: useStateHome } = React;

function HomeScreen({ accent = 'amber', empty = false, goto }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const D = window.NL_DATA;
  const [checked, setChecked] = useStateHome(false);

  // ── Empty / first day ──
  if (empty) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '60px 24px 24px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ width: 96, height: 96, position: 'relative', marginBottom: 32 }}>
            <div className="nl-breath" style={{ position: 'absolute', inset: 0, borderRadius: 99, background: `radial-gradient(circle at 50% 50%, ${ac.main}55, transparent 70%)` }} />
            <div style={{ position: 'absolute', inset: 30, borderRadius: 99, border: `1px solid ${ac.main}`, opacity: 0.5 }} />
          </div>
          <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, whiteSpace: 'nowrap' }}>最初の夜を、<br/>そっと始めよう。</h1>
          <p style={{ margin: '16px 0 0', maxWidth: 264, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.8 }}>まだ記録はありません。今夜のチェックインが、最初のひとつになります。うまくいかなくても大丈夫。</p>
        </div>
        <button onClick={() => setChecked(true)} style={{ width: '100%', minHeight: 54, borderRadius: window.NL.radius.control, border: 'none', background: ac.main, color: ac.ink, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, cursor: 'pointer', letterSpacing: 0.5 }}>今夜をチェックイン</button>
        <p style={{ margin: '14px 0 0', textAlign: 'center', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>pod「しずく」の仲間が、静かに待っています</p>
      </div>
    );
  }

  // ── Normal home ──
  const recent = D.nights.slice(-7);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <div style={{ padding: '58px 22px 28px' }}>
        <p style={{ margin: '0 0 4px', fontFamily: window.NL.latin, fontSize: 12, letterSpacing: 2.5, color: c.textTertiary, textTransform: 'uppercase' }}>Mon · 6/15 · 23:14</p>
        <h1 style={{ margin: '0 0 22px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.4, letterSpacing: 0.5 }}>こんばんは。<br/>今夜も、そっと閉じよう。</h1>

        {/* tonight status card */}
        <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: 20, marginBottom: 14 }}>
          {!checked ? (
            <React.Fragment>
              <p style={{ margin: '0 0 4px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary }}>今夜のチェックイン</p>
              <p style={{ margin: '0 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>まだ今夜は来ていないね。30秒、置いていきませんか。</p>
              <button onClick={() => setChecked(true)} style={{ width: '100%', minHeight: 50, borderRadius: window.NL.radius.control, border: 'none', background: ac.main, color: ac.ink, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, cursor: 'pointer' }}>チェックインを始める</button>
            </React.Fragment>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 99, background: c.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4L19 7"/></svg>
              </div>
              <div>
                <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>今夜は、来られた。</p>
                <p style={{ margin: '3px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>おやすみの準備ができたら、画面を閉じて。</p>
              </div>
            </div>
          )}
        </div>

        {/* two small stats */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
          <div style={{ flex: 1, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: '18px 18px' }}>
            <p style={{ margin: '0 0 6px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>戻ってきた証</p>
            <p style={{ margin: 0, fontFamily: window.NL.latin, fontSize: 26, fontWeight: 600, color: c.green }}>{D.stats.present}<span style={{ fontFamily: window.NL.jp, fontSize: 13, color: c.textSecondary, fontWeight: 400 }}> 夜</span></p>
            <p style={{ margin: '4px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>今月</p>
          </div>
          <div style={{ flex: 1, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: '18px 18px' }}>
            <p style={{ margin: '0 0 6px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>最近の気持ち</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: 99, background: D.MOODS[D.stats.topMood].hue }} />
              <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>{D.MOODS[D.stats.topMood].label}</p>
            </div>
            <p style={{ margin: '8px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>がいちばん多い</p>
          </div>
        </div>

        {/* recent nights strip */}
        <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: '18px 18px', marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
            <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary }}>この1週間</p>
            <button onClick={() => goto && goto('records')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: ac.main }}>記録を見る →</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {recent.map(n => (
              <div key={n.d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 22, height: 22, borderRadius: 99, background: n.in ? D.MOODS[n.mood].hue : 'transparent', border: n.in ? 'none' : `1.5px dashed ${c.hairline}`, opacity: n.in ? 1 : 0.7 }} />
                <span style={{ fontFamily: window.NL.latin, fontSize: 11, color: c.textTertiary }}>{n.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* pod glance */}
        <button onClick={() => goto && goto('pods')} style={{ width: '100%', textAlign: 'left', background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex' }}>
            {['#7FA98C', '#8390A8', '#7E89C0'].map((h, i) => (
              <div key={i} style={{ width: 32, height: 32, borderRadius: 99, background: h, marginLeft: i === 0 ? 0 : -8, border: `2px solid ${c.bgSurface}` }} />
            ))}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary }}>pod「しずく」</p>
            <p style={{ margin: '3px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>今夜 <span style={{ fontFamily: window.NL.latin, color: c.green }}>4</span> 人がもう来ている</p>
          </div>
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke={c.textTertiary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  );
}

window.HomeScreen = HomeScreen;
