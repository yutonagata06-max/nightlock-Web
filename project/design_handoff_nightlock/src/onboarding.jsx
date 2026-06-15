// Full onboarding — welcome → values → pod join (themed) → first setup → ready.
// Tone: never coercive, no "management" feeling, easy to enter, reassuring.
const { useState: useStateO } = React;

const POD_THEMES = [
  { key: 'late',  label: '夜更かしを減らしたい',   sub: '気づけば深夜。少しずつ早めたい人へ', members: 6 },
  { key: 'mind',  label: '考えすぎて眠れない',     sub: '頭が止まらない夜を、一緒に手放す', members: 5 },
  { key: 'sns',   label: 'スマホを置いて眠りたい', sub: '画面を閉じる習慣を、ゆるく支え合う', members: 8 },
  { key: 'morning', label: '朝型に戻したい',       sub: 'リズムを取り戻したい人のpod', members: 4 },
];

const POD_NAMES = { late: 'みなも', mind: 'しずく', sns: 'よあけ', morning: 'あさぎ' };
const POD_FACES = [
  { n: 'み', hue: '#7FA98C' }, { n: 'K', hue: '#8390A8' }, { n: 'ゆ', hue: '#B89A6A' },
  { n: 'R', hue: '#7E89C0' }, { n: 'あ', hue: '#C08071' }, { n: 'と', hue: '#7FA98C' },
];

function ODot({ active, ac }) {
  const c = window.NL.color;
  return <div style={{ width: active ? 18 : 6, height: 6, borderRadius: 99, background: active ? ac.main : c.hairline }} />;
}

function OnbPrimary({ children, onClick, disabled, ac }) {
  const c = window.NL.color;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: '100%', minHeight: 54, borderRadius: window.NL.radius.control, border: 'none',
      background: disabled ? c.bgSurface : ac.main, color: disabled ? c.textTertiary : ac.ink,
      fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500,
      cursor: disabled ? 'default' : 'pointer', letterSpacing: 0.5,
    }}>{children}</button>
  );
}

function Onboarding({ accent = 'amber' }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const total = 4; // values, pod, setup, ready (welcome is -1)
  const [step, setStep] = useStateO(-1);
  const [pod, setPod] = useStateO(null);
  const [bedtime, setBedtime] = useStateO(null);
  const [remind, setRemind] = useStateO(true);
  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);
  const podName = pod ? POD_NAMES[pod] : '';

  // ── Welcome ──
  if (step === -1) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 28px 40px', animation: `nlFade 600ms ${window.NL.ease} both` }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ width: 84, height: 84, borderRadius: 24, background: 'linear-gradient(155deg, #1E2838, #0E1420)', border: `0.5px solid ${c.hairline}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32 }}>
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none"><path d="M20 15.5A8.5 8.5 0 1 1 11 4a6.7 6.7 0 0 0 9 11.5Z" fill={ac.main} opacity="0.92"/></svg>
          </div>
          <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: 30, fontWeight: 500, color: c.textPrimary, lineHeight: 1.4, letterSpacing: 1 }}>NightLock</h1>
          <p style={{ margin: '18px 0 0', maxWidth: 280, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textSecondary, lineHeight: 1.8 }}>眠れない夜も、失敗した夜も、<br/>そっと戻ってこられる場所。</p>
        </div>
        <OnbPrimary ac={ac} onClick={next}>はじめる</OnbPrimary>
        <p style={{ margin: '14px 0 0', textAlign: 'center', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>アカウントは後でも作れます</p>
      </div>
    );
  }

  // ── Ready (done) ──
  if (step >= total) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 28px 40px', animation: `nlFade 600ms ${window.NL.ease} both` }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ display: 'flex', marginBottom: 28 }}>
            {POD_FACES.slice(0, 4).map((f, i) => (
              <div key={i} style={{ width: 44, height: 44, borderRadius: 99, background: f.hue, marginLeft: i === 0 ? 0 : -10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 15, fontWeight: 500, color: '#10151E', border: `2px solid ${c.bgBase}` }}>{f.n}</div>
            ))}
            <div style={{ width: 44, height: 44, borderRadius: 99, background: ac.main, marginLeft: -10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 15, fontWeight: 500, color: ac.ink, border: `2px solid ${c.bgBase}` }}>私</div>
          </div>
          <h1 style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5 }}>「{podName}」へようこそ。</h1>
          <p style={{ margin: '16px 0 0', maxWidth: 270, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>今夜から、いつでも来ていい。<br/>来られない夜があっても、ここは消えない。</p>
        </div>
        <OnbPrimary ac={ac} onClick={() => setStep(-1)}>今夜のチェックインへ</OnbPrimary>
      </div>
    );
  }

  // ── Header with progress + back ──
  const header = (
    <div style={{ display: 'flex', alignItems: 'center', paddingTop: 8, marginBottom: 28 }}>
      <button onClick={back} style={{ width: 44, height: 44, marginLeft: -10, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
        <svg width="11" height="18" viewBox="0 0 11 18" fill="none"><path d="M9 2L2 9l7 7" stroke={c.textSecondary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <div style={{ flex: 1, display: 'flex', gap: 6, justifyContent: 'center' }}>
        {Array.from({ length: total }).map((_, i) => <ODot key={i} active={i <= step} ac={ac} />)}
      </div>
      <div style={{ width: 44 }} />
    </div>
  );

  let body = null;
  let footer = null;

  if (step === 0) {
    // ── Values ──
    const values = [
      { t: '連続記録は、ありません。', s: 'streakを途切れさせる不安から自由に。大事なのは、戻ってこられること。' },
      { t: '見られて評価されません。', s: '気持ちもひとことも、誰にも公開されない。あなたのための記録です。' },
      { t: '仲間は、静かにそばに。', s: '同じ夜を過ごす数人がいる。声をかけ合わなくても、存在が支えになる。' },
    ];
    body = (
      <div style={{ animation: `nlStepIn 420ms ${window.NL.ease} both` }}>
        <h1 style={{ margin: '0 0 24px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>NightLock の約束</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {values.map((v, i) => (
            <div key={i} style={{ padding: 18, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}` }}>
              <p style={{ margin: '0 0 6px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5 }}>{v.t}</p>
              <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>{v.s}</p>
            </div>
          ))}
        </div>
      </div>
    );
    footer = <OnbPrimary ac={ac} onClick={next}>わかった</OnbPrimary>;
  }

  if (step === 1) {
    // ── Pod join (themed) ──
    body = (
      <div style={{ animation: `nlStepIn 420ms ${window.NL.ease} both` }}>
        <h1 style={{ margin: '0 0 8px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>どんな夜を、<br/>過ごしたい?</h1>
        <p style={{ margin: '0 0 22px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>近い願いの人たちと、小さなpodに入ります。あとで変えられます。</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {POD_THEMES.map(t => (
            <button key={t.key} onClick={() => setPod(t.key)} style={{
              textAlign: 'left', padding: 18, borderRadius: window.NL.radius.card,
              border: `1px solid ${pod === t.key ? ac.main : c.hairline}`,
              background: pod === t.key ? ac.soft : c.bgSurface, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 4px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, fontWeight: 500, color: c.textPrimary }}>{t.label}</p>
                <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, lineHeight: 1.6 }}>{t.sub}</p>
              </div>
              <span style={{ fontFamily: window.NL.latin, fontSize: window.NL.fs.xs, color: c.textTertiary, whiteSpace: 'nowrap' }}>{t.members}人</span>
            </button>
          ))}
        </div>
      </div>
    );
    footer = <OnbPrimary ac={ac} onClick={next} disabled={!pod}>{pod ? `「${podName}」に入る` : 'ひとつ選んでください'}</OnbPrimary>;
  }

  if (step === 2) {
    // ── First setup: bedtime intention + reminder ──
    const opts = ['今すぐ', '23:30', '24:00', '0:30', '決めない'];
    body = (
      <div style={{ animation: `nlStepIn 420ms ${window.NL.ease} both` }}>
        <h1 style={{ margin: '0 0 8px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>今夜は、<br/>いつ眠りたい?</h1>
        <p style={{ margin: '0 0 20px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>約束ではなく、やさしい意図として。守れなくて大丈夫。</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
          {opts.map(o => (
            <button key={o} onClick={() => setBedtime(o)} style={{
              minHeight: 48, padding: '12px 20px', borderRadius: window.NL.radius.chip,
              border: `1px solid ${bedtime === o ? ac.main : c.hairline}`,
              background: bedtime === o ? ac.soft : c.bgSurface,
              color: bedtime === o ? c.textPrimary : c.textSecondary,
              fontFamily: window.NL.jp, fontSize: window.NL.fs.md, cursor: 'pointer',
            }}>{o}</button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 18, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}` }}>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>そっとリマインド</p>
            <p style={{ margin: '4px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>{remind ? 'その時間に、急かさず声をかけます' : '通知はしません'}</p>
          </div>
          <button onClick={() => setRemind(v => !v)} style={{ width: 52, height: 31, borderRadius: 99, border: 'none', padding: 3, cursor: 'pointer', background: remind ? ac.main : c.accentNavy, display: 'flex', justifyContent: remind ? 'flex-end' : 'flex-start' }}>
            <span style={{ width: 25, height: 25, borderRadius: 99, background: '#fff' }} />
          </button>
        </div>
      </div>
    );
    footer = <OnbPrimary ac={ac} onClick={next} disabled={!bedtime}>これではじめる</OnbPrimary>;
  }

  if (step === 3) {
    // ── Pod match reveal before ready ──
    body = (
      <div style={{ animation: `nlStepIn 420ms ${window.NL.ease} both` }}>
        <h1 style={{ margin: '0 0 8px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>仲間が見つかった。</h1>
        <p style={{ margin: '0 0 22px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>pod「{podName}」には、いま {POD_FACES.length} 人。みんな、あなたと同じ願いを持っています。</p>
        <div style={{ padding: 22, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}` }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
            {POD_FACES.map((f, i) => (
              <div key={i} style={{ width: 40, height: 40, borderRadius: 99, background: f.hue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 14, fontWeight: 500, color: '#10151E' }}>{f.n}</div>
            ))}
          </div>
          <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>名前も顔も、出さなくていい。ここでは「来た / 来ない」だけが、そっと共有されます。</p>
        </div>
      </div>
    );
    footer = <OnbPrimary ac={ac} onClick={next}>輪に加わる</OnbPrimary>;
  }

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 24px 0' }}>
      {header}
      <div style={{ flex: 1, overflow: 'auto' }}>{body}</div>
      <div style={{ paddingBottom: 40, paddingTop: 16 }}>{footer}</div>
    </div>
  );
}

window.Onboarding = Onboarding;
