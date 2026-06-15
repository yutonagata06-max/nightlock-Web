// 記録 — segmented: カレンダー (month grid + night detail) / 傾向 (Insights).
// Data-richer per request, but kept calm and non-judgmental.
const { useState: useStateRec } = React;

function MiniBar({ label, value, max, hue, sub }) {
  const c = window.NL.color;
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 7 }}>
        <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary }}>{label}</span>
        <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, whiteSpace: 'nowrap' }}>{sub != null ? sub : `${value} 夜`}</span>
      </div>
      <div style={{ height: 8, borderRadius: 99, background: c.bgElevated, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 99, background: hue }} />
      </div>
    </div>
  );
}

function CalendarView({ accent, onPick, picked }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)' };
  const D = window.NL_DATA;
  const byDay = {}; D.nights.forEach(n => { byDay[n.d] = n; });
  const weekdays = ['月', '火', '水', '木', '金', '土', '日'];
  const offset = D.firstWeekday; // Mon-start grid; June 1 is Monday → 0
  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= 30; d++) cells.push(d);

  return (
    <div>
      <p style={{ margin: '0 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary }}>{D.monthLabel}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginBottom: 6 }}>
        {weekdays.map(w => <div key={w} style={{ textAlign: 'center', fontFamily: window.NL.jp, fontSize: 11, color: c.textTertiary }}>{w}</div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {cells.map((d, i) => {
          if (d == null) return <div key={`e${i}`} />;
          const n = byDay[d];
          const future = d > 15;
          const isPicked = picked === d;
          return (
            <button key={d} onClick={() => n && n.in && onPick(d)} disabled={!n || !n.in} style={{
              aspectRatio: '1', borderRadius: 12, cursor: n && n.in ? 'pointer' : 'default',
              border: isPicked ? `1.5px solid ${ac.main}` : `1px solid ${future ? 'transparent' : c.hairline}`,
              background: n && n.in ? `${D.MOODS[n.mood].hue}26` : 'transparent',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
              opacity: future ? 0.35 : 1, padding: 0,
            }}>
              <span style={{ fontFamily: window.NL.latin, fontSize: 12, color: n && n.in ? c.textPrimary : c.textTertiary }}>{d}</span>
              {n && n.in
                ? <span style={{ width: 6, height: 6, borderRadius: 99, background: D.MOODS[n.mood].hue }} />
                : <span style={{ width: 6, height: 6, borderRadius: 99, background: future ? 'transparent' : c.hairline }} />}
            </button>
          );
        })}
      </div>

      {/* legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
        {Object.entries(D.MOODS).map(([k, m]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: m.hue }} />
            <span style={{ fontFamily: window.NL.jp, fontSize: 11, color: c.textSecondary }}>{m.label}</span>
          </div>
        ))}
      </div>

      {/* picked night detail */}
      {picked && byDay[picked] && byDay[picked].in && (
        <div style={{ marginTop: 18, padding: 18, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: D.MOODS[byDay[picked].mood].hue }} />
            <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>6月{picked}日 · {D.MOODS[byDay[picked].mood].label}</span>
          </div>
          <div style={{ display: 'flex', gap: 22, marginBottom: byDay[picked].note ? 12 : 0 }}>
            <div><span style={{ display: 'block', fontFamily: window.NL.jp, fontSize: 11, color: c.textTertiary, marginBottom: 3 }}>画面時間</span><span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary }}>{byDay[picked].screen}</span></div>
            <div><span style={{ display: 'block', fontFamily: window.NL.jp, fontSize: 11, color: c.textTertiary, marginBottom: 3 }}>就寝の意図</span><span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary }}>{byDay[picked].bed}</span></div>
          </div>
          {byDay[picked].note && <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>「{byDay[picked].note}」</p>}
        </div>
      )}
      {!picked && <p style={{ margin: '18px 0 0', textAlign: 'center', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>色のついた夜をタップすると、その夜を読み返せます</p>}
    </div>
  );
}

function InsightsView({ accent }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C' };
  const D = window.NL_DATA;
  const s = D.stats;
  const maxMood = Math.max(...Object.values(s.moodCounts));
  const maxScreen = Math.max(...Object.values(s.screenCounts));

  return (
    <div>
      {/* summary band */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
        {[
          { v: `${s.present}/${s.total}`, l: '来た夜', hue: c.green },
          { v: `${s.keptRate}%`, l: '意図を守れた', hue: ac.main },
          { v: D.MOODS[s.topMood].label, l: '多い気持ち', hue: D.MOODS[s.topMood].hue, small: true },
        ].map((x, i) => (
          <div key={i} style={{ flex: 1, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: '16px 12px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 6px', fontFamily: x.small ? window.NL.jp : window.NL.latin, fontSize: x.small ? 16 : 22, fontWeight: 600, color: x.hue }}>{x.v}</p>
            <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: 11, color: c.textTertiary, lineHeight: 1.4 }}>{x.l}</p>
          </div>
        ))}
      </div>

      {/* mood distribution */}
      <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: 20, marginBottom: 14 }}>
        <p style={{ margin: '0 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary }}>気持ちのうつろい</p>
        {Object.entries(s.moodCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => (
          <MiniBar key={k} label={D.MOODS[k].label} value={v} max={maxMood} hue={D.MOODS[k].hue} />
        ))}
      </div>

      {/* screen-time feel */}
      <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: 20, marginBottom: 14 }}>
        <p style={{ margin: '0 0 6px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary }}>画面時間の体感</p>
        <p style={{ margin: '0 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>計測値ではなく、あなたの感覚の記録</p>
        {D.SCREEN.map(k => (
          <MiniBar key={k} label={k} value={s.screenCounts[k]} max={maxScreen} hue={k === '長かった' ? '#C08071' : k === 'ふつう' ? '#8390A8' : c.green} />
        ))}
      </div>

      {/* gentle takeaway */}
      <div style={{ padding: 18, background: c.greenSoft, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}` }}>
        <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.8 }}>欠けた夜もあったけれど、今月は <span style={{ color: c.green, fontFamily: window.NL.latin, fontWeight: 600 }}>{s.present}</span> 回も戻ってこられた。連続じゃなくていい。その積み重ねが、ちゃんと残っています。</p>
      </div>
    </div>
  );
}

function RecordsScreen({ accent = 'amber', empty = false }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)' };
  const [seg, setSeg] = useStateRec('cal');
  const [picked, setPicked] = useStateRec(15);

  if (empty) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 32px' }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, border: `1.5px dashed ${c.hairline}`, marginBottom: 22 }} />
        <h2 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.lg, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5 }}>まだ、記録はありません</h2>
        <p style={{ margin: '12px 0 0', maxWidth: 240, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>今夜のチェックインから、最初の夜がここに残ります。</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <div style={{ padding: '58px 22px 28px' }}>
        <h1 style={{ margin: '0 0 18px', fontFamily: window.NL.jp, fontSize: window.NL.fs.lg, fontWeight: 500, color: c.textPrimary, letterSpacing: 0.5 }}>夜の記録</h1>

        {/* segmented */}
        <div style={{ display: 'flex', gap: 4, padding: 4, background: c.bgElevated, borderRadius: window.NL.radius.control, marginBottom: 22 }}>
          {[{ k: 'cal', l: 'カレンダー' }, { k: 'ins', l: '傾向' }].map(o => (
            <button key={o.k} onClick={() => setSeg(o.k)} style={{
              flex: 1, minHeight: 40, borderRadius: 10, border: 'none', cursor: 'pointer',
              background: seg === o.k ? ac.main : 'transparent',
              color: seg === o.k ? ac.ink : c.textSecondary,
              fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, fontWeight: 500,
            }}>{o.l}</button>
          ))}
        </div>

        {seg === 'cal' ? <CalendarView accent={accent} onPick={setPicked} picked={picked} /> : <InsightsView accent={accent} />}
      </div>
    </div>
  );
}

window.RecordsScreen = RecordsScreen;
