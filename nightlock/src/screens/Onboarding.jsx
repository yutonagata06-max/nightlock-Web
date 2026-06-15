import { useState } from 'react';
import { theme as t } from '../theme.js';
import { PrimaryBtn } from '../components/PrimaryBtn.jsx';

const POD_THEMES = [
  { key: 'late',    label: '夜更かしを減らしたい',  sub: '気づけば深夜。少しずつ早めたい人へ',     members: 6 },
  { key: 'mind',   label: '考えすぎて眠れない',     sub: '頭が止まらない夜を、一緒に手放す',       members: 5 },
  { key: 'sns',    label: 'スマホを置いて眠りたい', sub: '画面を閉じる習慣を、ゆるく支え合う',     members: 8 },
  { key: 'morning',label: '朝型に戻したい',         sub: 'リズムを取り戻したい人のpod',            members: 4 },
];
const POD_NAMES = { late: 'みなも', mind: 'しずく', sns: 'よあけ', morning: 'あさぎ' };
const POD_FACES = [
  { n: 'み', hue: '#7FA98C' }, { n: 'K', hue: '#8390A8' }, { n: 'ゆ', hue: '#B89A6A' },
  { n: 'R', hue: '#7E89C0' }, { n: 'あ', hue: '#C08071' }, { n: 'と', hue: '#7FA98C' },
];
const BEDTIME_OPTS = ['今すぐ', '23:30', '24:00', '0:30', '決めない'];

function ODot({ active, ac }) {
  const c = t.color;
  return <div style={{ width: active ? 18 : 6, height: 6, borderRadius: 99, background: active ? ac.main : c.hairline, transition: 'all 0.3s' }} />;
}

export default function Onboarding({ accent = 'amber', onComplete }) {
  const c = t.color;
  const ac = t.accents[accent] || t.accents.amber;
  const total = 4;
  const [step, setStep] = useState(-1);
  const [pod, setPod] = useState(null);
  const [bedtime, setBedtime] = useState(null);
  const [remind, setRemind] = useState(true);
  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);
  const podName = pod ? POD_NAMES[pod] : '';

  // ── Welcome ──
  if (step === -1) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 28px 40px', animation: `nlFade 600ms ${t.ease} both` }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ width: 84, height: 84, borderRadius: 24, background: 'linear-gradient(155deg, #1E2838, #0E1420)', border: `0.5px solid ${c.hairline}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32 }}>
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
              <path d="M20 15.5A8.5 8.5 0 1 1 11 4a6.7 6.7 0 0 0 9 11.5Z" fill={ac.main} opacity="0.92"/>
            </svg>
          </div>
          <h1 style={{ margin: 0, fontFamily: t.jp, fontSize: 30, fontWeight: 500, color: c.textPrimary, lineHeight: 1.4, letterSpacing: 1 }}>NightLock</h1>
          <p style={{ margin: '18px 0 0', maxWidth: 280, fontFamily: t.jp, fontSize: t.fs.md, color: c.textSecondary, lineHeight: 1.8 }}>眠れない夜も、失敗した夜も、<br/>そっと戻ってこられる場所。</p>
        </div>
        <PrimaryBtn ac={ac} onClick={next}>はじめる</PrimaryBtn>
        <p style={{ margin: '14px 0 0', textAlign: 'center', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>アカウントは後でも作れます</p>
      </div>
    );
  }

  // ── Ready ──
  if (step >= total) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 28px 40px', animation: `nlFade 600ms ${t.ease} both` }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ display: 'flex', marginBottom: 28 }}>
            {POD_FACES.slice(0, 4).map((f, i) => (
              <div key={i} style={{ width: 44, height: 44, borderRadius: 99, background: f.hue, marginLeft: i === 0 ? 0 : -10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: t.jp, fontSize: 15, fontWeight: 500, color: '#10151E', border: `2px solid ${c.bgBase}` }}>{f.n}</div>
            ))}
            <div style={{ width: 44, height: 44, borderRadius: 99, background: ac.main, marginLeft: -10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: t.jp, fontSize: 15, fontWeight: 500, color: ac.ink, border: `2px solid ${c.bgBase}` }}>私</div>
          </div>
          <h1 style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5 }}>「{podName}」へようこそ。</h1>
          <p style={{ margin: '16px 0 0', maxWidth: 270, fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>今夜から、いつでも来ていい。<br/>来られない夜があっても、ここは消えない。</p>
        </div>
        <PrimaryBtn ac={ac} onClick={() => { setStep(-1); onComplete?.(); }}>今夜のチェックインへ</PrimaryBtn>
      </div>
    );
  }

  // ── Header ──
  const header = (
    <div style={{ display: 'flex', alignItems: 'center', paddingTop: 8, marginBottom: 28 }}>
      <button onClick={back} style={{ width: 44, height: 44, marginLeft: -10, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
        <svg width="11" height="18" viewBox="0 0 11 18" fill="none">
          <path d="M9 2L2 9l7 7" stroke={c.textSecondary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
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
    const values = [
      { t: '連続記録は、ありません。', s: 'streakを途切れさせる不安から自由に。大事なのは、戻ってこられること。' },
      { t: '見られて評価されません。', s: '気持ちもひとことも、誰にも公開されない。あなたのための記録です。' },
      { t: '仲間は、静かにそばに。', s: '同じ夜を過ごす数人がいる。声をかけ合わなくても、存在が支えになる。' },
    ];
    body = (
      <div style={{ animation: `nlStepIn 420ms ${t.ease} both` }}>
        <h1 style={{ margin: '0 0 24px', fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>NightLock の約束</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {values.map((v, i) => (
            <div key={i} style={{ padding: 18, background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}` }}>
              <p style={{ margin: '0 0 6px', fontFamily: t.jp, fontSize: t.fs.md, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5 }}>{v.t}</p>
              <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>{v.s}</p>
            </div>
          ))}
        </div>
      </div>
    );
    footer = <PrimaryBtn ac={ac} onClick={next}>わかった</PrimaryBtn>;
  }

  if (step === 1) {
    body = (
      <div style={{ animation: `nlStepIn 420ms ${t.ease} both` }}>
        <h1 style={{ margin: '0 0 8px', fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>どんな夜を、<br/>過ごしたい?</h1>
        <p style={{ margin: '0 0 22px', fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>近い願いの人たちと、小さなpodに入ります。あとで変えられます。</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {POD_THEMES.map(th => (
            <button key={th.key} onClick={() => setPod(th.key)} style={{
              textAlign: 'left', padding: 18, borderRadius: t.radius.card,
              border: `1px solid ${pod === th.key ? ac.main : c.hairline}`,
              background: pod === th.key ? ac.soft : c.bgSurface, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 14,
            }}>
              <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 4px', fontFamily: t.jp, fontSize: t.fs.md, fontWeight: 500, color: c.textPrimary }}>{th.label}</p>
                <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary, lineHeight: 1.6 }}>{th.sub}</p>
              </div>
              <span style={{ fontFamily: t.latin, fontSize: t.fs.xs, color: c.textTertiary, whiteSpace: 'nowrap' }}>{th.members}人</span>
            </button>
          ))}
        </div>
      </div>
    );
    footer = <PrimaryBtn ac={ac} onClick={next} disabled={!pod}>{pod ? `「${podName}」に入る` : 'ひとつ選んでください'}</PrimaryBtn>;
  }

  if (step === 2) {
    body = (
      <div style={{ animation: `nlStepIn 420ms ${t.ease} both` }}>
        <h1 style={{ margin: '0 0 8px', fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>今夜は、<br/>いつ眠りたい?</h1>
        <p style={{ margin: '0 0 20px', fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>約束ではなく、やさしい意図として。守れなくて大丈夫。</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
          {BEDTIME_OPTS.map(o => (
            <button key={o} onClick={() => setBedtime(o)} style={{
              minHeight: 48, padding: '12px 20px', borderRadius: t.radius.chip,
              border: `1px solid ${bedtime === o ? ac.main : c.hairline}`,
              background: bedtime === o ? ac.soft : c.bgSurface,
              color: bedtime === o ? c.textPrimary : c.textSecondary,
              fontFamily: t.jp, fontSize: t.fs.md, cursor: 'pointer',
            }}>{o}</button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 18, background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}` }}>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.md, color: c.textPrimary }}>そっとリマインド</p>
            <p style={{ margin: '4px 0 0', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>{remind ? 'その時間に、急かさず声をかけます' : '通知はしません'}</p>
          </div>
          <button onClick={() => setRemind(v => !v)} style={{ width: 52, height: 31, borderRadius: 99, border: 'none', padding: 3, cursor: 'pointer', background: remind ? ac.main : c.accentNavy, display: 'flex', justifyContent: remind ? 'flex-end' : 'flex-start', flexShrink: 0 }}>
            <span style={{ width: 25, height: 25, borderRadius: 99, background: '#fff', display: 'block' }} />
          </button>
        </div>
      </div>
    );
    footer = <PrimaryBtn ac={ac} onClick={next} disabled={!bedtime}>これではじめる</PrimaryBtn>;
  }

  if (step === 3) {
    body = (
      <div style={{ animation: `nlStepIn 420ms ${t.ease} both` }}>
        <h1 style={{ margin: '0 0 8px', fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5, letterSpacing: 0.5 }}>仲間が見つかった。</h1>
        <p style={{ margin: '0 0 22px', fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>pod「{podName}」には、いま {POD_FACES.length} 人。みんな、あなたと同じ願いを持っています。</p>
        <div style={{ padding: 22, background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}` }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
            {POD_FACES.map((f, i) => (
              <div key={i} style={{ width: 40, height: 40, borderRadius: 99, background: f.hue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: t.jp, fontSize: 14, fontWeight: 500, color: '#10151E' }}>{f.n}</div>
            ))}
          </div>
          <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>名前も顔も、出さなくていい。ここでは「来た / 来ない」だけが、そっと共有されます。</p>
        </div>
      </div>
    );
    footer = <PrimaryBtn ac={ac} onClick={next}>輪に加わる</PrimaryBtn>;
  }

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '64px 24px 0' }}>
      {header}
      <div style={{ flex: 1, overflow: 'auto' }}>{body}</div>
      <div style={{ paddingBottom: 40, paddingTop: 16 }}>{footer}</div>
    </div>
  );
}
