// Variation A — 「夜を閉じる」 one-question-at-a-time full-screen ritual.
// Calm, sequential, solo. Accent + state (comeback / streak) are tweakable.
const { useState, useRef } = React;

const ACCENTS = {
  amber: { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' },
  green: { main: '#7FA98C', soft: 'rgba(127,169,140,0.14)', ink: '#0E1611' },
  navy:  { main: '#8FA0CF', soft: 'rgba(143,160,207,0.15)', ink: '#0C1020' },
};

const MOODS = [
  { key: 'calm',  label: '穏やか',     hue: '#7FA98C' },
  { key: 'foggy', label: 'もやもや',   hue: '#8390A8' },
  { key: 'lonely',label: 'さみしい',   hue: '#7E89C0' },
  { key: 'tired', label: '疲れた',     hue: '#B89A6A' },
  { key: 'restless',label: '高ぶってる', hue: '#C08071' },
];
const TRIGGERS = ['SNS', '動画', '仕事・課題', '人のこと', '考えごと', 'なんとなく'];
const SCREENFEEL = ['短かった', 'ふつう', '長かった'];
const BEDTIMES = ['今すぐ', '23:30', '24:00', '0:30', '決めない'];

function NLProgress({ n, total, ac }) {
  const c = window.NL.color;
  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === n ? 18 : 6, height: 6, borderRadius: 99,
          background: i <= n ? ac.main : c.hairline,
          transition: 'none',
        }} />
      ))}
    </div>
  );
}

function NLChip({ label, active, onClick, ac }) {
  const c = window.NL.color;
  return (
    <button onClick={onClick} style={{
      minHeight: 48, padding: '12px 20px', borderRadius: window.NL.radius.chip,
      border: `1px solid ${active ? ac.main : c.hairline}`,
      background: active ? ac.soft : c.bgSurface,
      color: active ? c.textPrimary : c.textSecondary,
      fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 400,
      cursor: 'pointer', transition: 'none', letterSpacing: 0.2,
    }}>{label}</button>
  );
}

function StepShell({ children, k }) {
  return (
    <div key={k} style={{ flex: 1, display: 'flex', flexDirection: 'column', animation: `nlStepIn 420ms ${window.NL.ease} both` }}>{children}</div>
  );
}

function Screen({ children }) {
  return <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 24px 0' }}>{children}</div>;
}
function Footer({ children }) {
  return <div style={{ paddingBottom: 40, paddingTop: 16 }}>{children}</div>;
}
function PrimaryBtn({ children, onClick, disabled, ac }) {
  const c = window.NL.color;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: '100%', minHeight: 54, borderRadius: window.NL.radius.control, border: 'none',
      background: disabled ? c.bgSurface : ac.main,
      color: disabled ? c.textTertiary : ac.ink,
      fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500,
      cursor: disabled ? 'default' : 'pointer', transition: 'none', letterSpacing: 0.5,
    }}>{children}</button>
  );
}
function Breath({ tint, idle }) {
  return (
    <div style={{ width: 96, height: 96, margin: idle ? '0 auto 32px' : '0 0 36px', position: 'relative' }}>
      <div className="nl-breath" style={{ position: 'absolute', inset: 0, borderRadius: 99, background: `radial-gradient(circle at 50% 50%, ${tint}55, transparent 70%)` }} />
      <div style={{ position: 'absolute', inset: 30, borderRadius: 99, border: `1px solid ${tint}`, opacity: 0.5 }} />
    </div>
  );
}

function CheckinA({ accent = 'amber', state = 'comeback' }) {
  const c = window.NL.color;
  const ac = ACCENTS[accent] || ACCENTS.amber;
  const total = 5;
  const [step, setStep] = useState(-1);
  const [ans, setAns] = useState({ mood: null, triggers: [], screen: null, bedtime: null, note: '' });
  const set = (patch) => setAns(a => ({ ...a, ...patch }));
  const toggleTrigger = (t) => setAns(a => ({ ...a, triggers: a.triggers.includes(t) ? a.triggers.filter(x => x !== t) : [...a.triggers, t] }));
  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);

  const heading = (title, sub) => (
    <div style={{ marginBottom: 28 }}>
      <h2 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5, whiteSpace: 'pre-line' }}>{title}</h2>
      {sub && <p style={{ margin: '10px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>{sub}</p>}
    </div>
  );

  // ── Welcome ──
  if (step === -1) {
    const isComeback = state === 'comeback';
    return (
      <Screen>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', animation: `nlFade 600ms ${window.NL.ease} both` }}>
          <Breath tint={ac.main} />
          <p style={{ margin: '0 0 8px', fontFamily: window.NL.latin, fontSize: window.NL.fs.xs, letterSpacing: 3, color: c.textTertiary, textTransform: 'uppercase' }}>Sun · 6/1 · 23:14</p>
          <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.6, letterSpacing: 0.5 }}>今夜を、<br/>そっと閉じましょう。</h1>
          {isComeback ? (
            <p style={{ margin: '18px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>昨夜は来られなかったね。<br/>大丈夫、また今夜から始められる。</p>
          ) : (
            <p style={{ margin: '18px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}><span style={{ fontFamily: window.NL.latin, color: ac.main, fontWeight: 600 }}>5</span> 夜つづけて、<br/>あなたはここに戻ってきている。</p>
          )}
        </div>
        <Footer>
          <PrimaryBtn ac={ac} onClick={next}>チェックインを始める</PrimaryBtn>
          <p style={{ margin: '14px 0 0', textAlign: 'center', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>30秒ほど · いつでも閉じられます</p>
        </Footer>
      </Screen>
    );
  }

  // ── Done ──
  if (step >= total) {
    const isComeback = state === 'comeback';
    const nights = isComeback ? 1 : 5;
    return (
      <Screen>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', animation: `nlFade 600ms ${window.NL.ease} both` }}>
          <Breath tint={c.green} idle />
          <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.6 }}>今夜も、<br/>来てくれてありがとう。</h1>
          <div style={{ marginTop: 28, padding: '14px 22px', borderRadius: window.NL.radius.card, background: c.greenSoft, border: `1px solid ${c.hairline}`, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: c.green }} />
            <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.green, lineHeight: 1.6 }}>戻ってきた証 · <span style={{ fontFamily: window.NL.latin, fontWeight: 600 }}>{nights}</span> 夜</p>
          </div>
          <p style={{ margin: '22px 0 0', maxWidth: 264, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>{isComeback ? '連続じゃなくていい。\n戻ってこられたことが、ぜんぶ。' : '今夜も、自分のために来られた。\nその静けさを持って、おやすみ。'}</p>
        </div>
        <Footer>
          <PrimaryBtn ac={ac} onClick={() => setStep(-1)}>画面を閉じて、おやすみ</PrimaryBtn>
        </Footer>
      </Screen>
    );
  }

  const steps = [
    <StepShell k="mood">
      {heading('今、どんな気持ち?', 'ひとつ選ぶだけ。正解はありません。')}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {MOODS.map(m => (
          <button key={m.key} onClick={() => set({ mood: m.key })} style={{
            display: 'flex', alignItems: 'center', gap: 16, minHeight: 56, padding: '0 20px',
            borderRadius: window.NL.radius.control,
            border: `1px solid ${ans.mood === m.key ? m.hue : c.hairline}`,
            background: ans.mood === m.key ? c.accentNavy : c.bgSurface,
            cursor: 'pointer', transition: 'none',
          }}>
            <span style={{ width: 12, height: 12, borderRadius: 99, background: m.hue, opacity: ans.mood === m.key ? 1 : 0.5, flexShrink: 0 }} />
            <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: ans.mood === m.key ? c.textPrimary : c.textSecondary }}>{m.label}</span>
          </button>
        ))}
      </div>
    </StepShell>,
    <StepShell k="trigger">
      {heading('眠りを遠ざけているのは?', '思いあたるものを、いくつでも。')}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {TRIGGERS.map(t => <NLChip key={t} label={t} ac={ac} active={ans.triggers.includes(t)} onClick={() => toggleTrigger(t)} />)}
      </div>
    </StepShell>,
    <StepShell k="screen">
      {heading('今日の画面時間は、\n体感でどうだった?', '計測値ではなく、あなたの感覚で。')}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {SCREENFEEL.map(s => (
          <button key={s} onClick={() => set({ screen: s })} style={{
            minHeight: 56, padding: '0 20px', borderRadius: window.NL.radius.control,
            border: `1px solid ${ans.screen === s ? ac.main : c.hairline}`,
            background: ans.screen === s ? ac.soft : c.bgSurface,
            color: ans.screen === s ? c.textPrimary : c.textSecondary,
            fontFamily: window.NL.jp, fontSize: window.NL.fs.md, textAlign: 'left',
            cursor: 'pointer', transition: 'none',
          }}>{s}</button>
        ))}
      </div>
    </StepShell>,
    <StepShell k="bedtime">
      {heading('今夜は、いつ眠る?', '宣言ではなく、やさしい意図として。')}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {BEDTIMES.map(b => <NLChip key={b} label={b} ac={ac} active={ans.bedtime === b} onClick={() => set({ bedtime: b })} />)}
      </div>
    </StepShell>,
    <StepShell k="note">
      {heading('ひとこと、置いていく?', '誰にも見せません。書かなくてもいい。')}
      <textarea value={ans.note} onChange={e => set({ note: e.target.value })} placeholder="今日の自分へ、ひとこと…" rows={4} style={{
        width: '100%', boxSizing: 'border-box', resize: 'none', padding: '16px 18px',
        borderRadius: window.NL.radius.control, border: `1px solid ${c.hairline}`, background: c.bgSurface,
        color: c.textPrimary, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, lineHeight: 1.7, outline: 'none',
      }} />
    </StepShell>,
  ];

  const canNext = [ans.mood, true, ans.screen, true, true][step];
  const isLast = step === total - 1;

  return (
    <Screen>
      <div style={{ paddingTop: 8, paddingBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button onClick={back} style={{ width: 44, height: 44, marginLeft: -10, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <svg width="11" height="18" viewBox="0 0 11 18" fill="none"><path d="M9 2L2 9l7 7" stroke={c.textSecondary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <div style={{ flex: 1 }}><NLProgress n={step} total={total} ac={ac} /></div>
          <div style={{ width: 44 }} />
        </div>
      </div>
      {steps[step]}
      <Footer>
        <PrimaryBtn ac={ac} onClick={next} disabled={!canNext}>{isLast ? '今夜を閉じる' : '次へ'}</PrimaryBtn>
        <button onClick={next} style={{ width: '100%', marginTop: 12, height: 44, border: 'none', background: 'transparent', color: c.textTertiary, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, cursor: 'pointer' }}>スキップする</button>
      </Footer>
    </Screen>
  );
}

window.CheckinA = CheckinA;
window.NL_ACCENTS = ACCENTS;
