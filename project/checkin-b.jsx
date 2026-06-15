// Variation B — 「戻ってこれる場所」 single scrollable sheet with pod presence.
// All sections visible at once; companions softly present for warmth.
const { useState: useStateB } = React;

const MOODS_B = [
  { key: 'calm',  label: '穏やか',   hue: '#7FA98C' },
  { key: 'foggy', label: 'もやもや', hue: '#8390A8' },
  { key: 'lonely',label: 'さみしい', hue: '#7E89C0' },
  { key: 'tired', label: '疲れた',   hue: '#B89A6A' },
  { key: 'restless',label: '高ぶり', hue: '#C08071' },
];
const TRIGGERS_B = ['SNS', '動画', '仕事・課題', '人のこと', '考えごと', 'なんとなく'];
const SCREENFEEL_B = ['短かった', 'ふつう', '長かった'];
const BEDTIMES_B = ['今すぐ', '23:30', '24:00', '0:30', '決めない'];

const POD = [
  { n: 'み', hue: '#7FA98C', in: true,  when: '22:48' },
  { n: 'K',  hue: '#8390A8', in: true,  when: '23:02' },
  { n: 'ゆ', hue: '#B89A6A', in: false, when: null },
  { n: 'R',  hue: '#7E89C0', in: true,  when: '23:10' },
  { n: 'あ', hue: '#C08071', in: false, when: null },
];

function PodAvatar({ a, me, size = 40 }) {
  const c = window.NL.color;
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: 99,
        background: me ? c.amber : (a.in ? a.hue : 'transparent'),
        border: a.in || me ? 'none' : `1.5px dashed ${c.textTertiary}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: window.NL.jp, fontSize: 15, fontWeight: 500,
        color: me ? '#1A130A' : (a.in ? '#10151E' : c.textTertiary),
        opacity: a.in || me ? 1 : 0.6,
      }}>{me ? '私' : a.n}</div>
      {(a.in || me) && <span style={{ position: 'absolute', bottom: -1, right: -1, width: 12, height: 12, borderRadius: 99, background: c.green, border: `2px solid ${c.bgBase}` }} />}
    </div>
  );
}

function CardB({ title, children }) {
  const c = window.NL.color;
  return (
    <section style={{
      background: c.bgSurface, borderRadius: window.NL.radius.card,
      border: `1px solid ${c.hairline}`, padding: 20, marginBottom: 14,
    }}>
      <h3 style={{ margin: '0 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary, letterSpacing: 0.3 }}>{title}</h3>
      {children}
    </section>
  );
}

function ChipB({ label, active, onClick }) {
  const c = window.NL.color;
  return (
    <button onClick={onClick} style={{
      minHeight: 44, padding: '10px 16px', borderRadius: window.NL.radius.chip,
      border: `1px solid ${active ? c.amber : c.hairline}`,
      background: active ? c.amberSoft : c.bgElevated,
      color: active ? c.textPrimary : c.textSecondary,
      fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, cursor: 'pointer',
      transition: 'none',
    }}>{label}</button>
  );
}

function CheckinB() {
  const c = window.NL.color;
  const [done, setDone] = useStateB(false);
  const [ans, setAns] = useStateB({ mood: null, triggers: [], screen: null, bedtime: null, note: '' });
  const set = (patch) => setAns(a => ({ ...a, ...patch }));
  const toggle = (t) => setAns(a => ({ ...a, triggers: a.triggers.includes(t) ? a.triggers.filter(x => x !== t) : [...a.triggers, t] }));
  const checkedCount = POD.filter(p => p.in).length;

  if (done) {
    return (
      <div style={{ position: 'absolute', inset: 0, paddingTop: 64, display: 'flex', flexDirection: 'column', padding: '64px 24px 40px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', animation: `nlFade 600ms ${window.NL.ease} both` }}>
          <div style={{ display: 'flex', marginBottom: 28 }}>
            {[...POD.filter(p => p.in), { me: true }].map((a, i) => (
              <div key={i} style={{ marginLeft: i === 0 ? 0 : -10 }}><PodAvatar a={a.me ? {} : a} me={a.me} size={46} /></div>
            ))}
          </div>
          <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.6 }}>輪に、戻ってこられた。</h1>
          <p style={{ margin: '16px 0 0', maxWidth: 270, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>今夜、あなたを入れて <span style={{ fontFamily: window.NL.latin, fontWeight: 600, color: c.green }}>{checkedCount + 1}</span> 人がここに来た。<br/>比べなくていい。いるだけでいい。</p>
        </div>
        <button onClick={() => { setDone(false); setAns({ mood: null, triggers: [], screen: null, bedtime: null, note: '' }); }} style={{ width: '100%', minHeight: 54, borderRadius: window.NL.radius.control, border: 'none', background: c.amber, color: '#1A130A', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, cursor: 'pointer', letterSpacing: 0.5 }}>そっと閉じて、おやすみ</button>
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, paddingTop: 56, overflow: 'auto' }}>
      <div style={{ padding: '8px 20px 120px' }}>
        {/* header */}
        <p style={{ margin: '0 0 4px', fontFamily: window.NL.latin, fontSize: window.NL.fs.xs, letterSpacing: 2.5, color: c.textTertiary, textTransform: 'uppercase' }}>Sun · 6/1 · 23:14</p>
        <h1 style={{ margin: '0 0 20px', fontFamily: window.NL.jp, fontSize: window.NL.fs.lg, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>今夜のチェックイン</h1>

        {/* comeback + pod presence */}
        <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, padding: 20, marginBottom: 14 }}>
          <p style={{ margin: '0 0 16px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>昨夜は来られなかったね。<br/>大丈夫、<span style={{ color: c.green }}>また今夜から</span>。仲間も待ってる。</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {POD.map((a, i) => <PodAvatar key={i} a={a} />)}
            <PodAvatar a={{}} me />
          </div>
          <p style={{ margin: '14px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>今夜 <span style={{ fontFamily: window.NL.latin, color: c.green }}>{checkedCount}</span> 人がもう来ている · あなたの pod「<span style={{ color: c.textSecondary }}>みなも</span>」</p>
        </div>

        {/* mood */}
        <CardB title="今、どんな気持ち?">
          <div style={{ display: 'flex', gap: 8 }}>
            {MOODS_B.map(m => (
              <button key={m.key} onClick={() => set({ mood: m.key })} style={{
                flex: 1, padding: '12px 4px', borderRadius: window.NL.radius.chip,
                border: `1px solid ${ans.mood === m.key ? m.hue : c.hairline}`,
                background: ans.mood === m.key ? c.accentNavy : c.bgElevated,
                cursor: 'pointer', transition: 'none',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              }}>
                <span style={{ width: 10, height: 10, borderRadius: 99, background: m.hue, opacity: ans.mood === m.key ? 1 : 0.5 }} />
                <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: ans.mood === m.key ? c.textPrimary : c.textSecondary, lineHeight: 1.3 }}>{m.label}</span>
              </button>
            ))}
          </div>
        </CardB>

        {/* trigger */}
        <CardB title="眠りを遠ざけているのは?">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TRIGGERS_B.map(t => <ChipB key={t} label={t} active={ans.triggers.includes(t)} onClick={() => toggle(t)} />)}
          </div>
        </CardB>

        {/* screen feeling */}
        <CardB title="画面時間は、体感でどう?">
          <div style={{ display: 'flex', gap: 8 }}>
            {SCREENFEEL_B.map(s => (
              <button key={s} onClick={() => set({ screen: s })} style={{
                flex: 1, minHeight: 44, borderRadius: window.NL.radius.chip,
                border: `1px solid ${ans.screen === s ? c.amber : c.hairline}`,
                background: ans.screen === s ? c.amberSoft : c.bgElevated,
                color: ans.screen === s ? c.textPrimary : c.textSecondary,
                fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, cursor: 'pointer',
                transition: 'none',
              }}>{s}</button>
            ))}
          </div>
        </CardB>

        {/* bedtime */}
        <CardB title="今夜は、いつ眠る?">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {BEDTIMES_B.map(b => <ChipB key={b} label={b} active={ans.bedtime === b} onClick={() => set({ bedtime: b })} />)}
          </div>
        </CardB>

        {/* reflection */}
        <CardB title="ひとこと置いていく? (任意)">
          <textarea value={ans.note} onChange={e => set({ note: e.target.value })} placeholder="今日の自分へ、ひとこと…" rows={3} style={{
            width: '100%', boxSizing: 'border-box', resize: 'none',
            padding: '14px 16px', borderRadius: window.NL.radius.control,
            border: `1px solid ${c.hairline}`, background: c.bgElevated,
            color: c.textPrimary, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm,
            lineHeight: 1.7, outline: 'none',
          }} />
        </CardB>
      </div>

      {/* sticky footer */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '16px 20px 34px', background: `linear-gradient(to top, ${c.bgBase} 60%, transparent)` }}>
        <button onClick={() => setDone(true)} style={{ width: '100%', minHeight: 54, borderRadius: window.NL.radius.control, border: 'none', background: c.amber, color: '#1A130A', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, cursor: 'pointer', letterSpacing: 0.5 }}>今夜を記録して、輪に戻る</button>
      </div>
    </div>
  );
}

window.CheckinB = CheckinB;
