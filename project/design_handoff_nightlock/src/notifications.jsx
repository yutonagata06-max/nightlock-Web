// Lock-screen bedtime reminders — 3 tone samples + an in-app settings preview.
// Tone goals: invites gently, never commands, easy to open, reassuring.
const { useState: useStateN } = React;

function NLMark({ size = 20, tint }) {
  // Soft crescent — NightLock app mark.
  const c = window.NL.color;
  const t = tint || c.amber;
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.28, background: `linear-gradient(155deg, #1E2838, #0E1420)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `0.5px solid ${c.hairline}` }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
        <path d="M20 15.5A8.5 8.5 0 1 1 11 4a6.7 6.7 0 0 0 9 11.5Z" fill={t} opacity="0.92"/>
      </svg>
    </div>
  );
}

const TONES = [
  {
    key: 'invite',
    tag: 'やさしく誘う',
    title: 'そろそろ、夜を閉じませんか?',
    body: '宣言した 24:00 まであと30分。今夜のチェックインは1分で。',
    time: '23:30',
  },
  {
    key: 'company',
    tag: '実況に寄り添う',
    title: '眠れない夜も、ここにいていい。',
    body: '今夜はみなもの仲間が4人、まだ起きてる。声をかけなくても、いるだけで。',
    time: '0:48',
  },
  {
    key: 'soft',
    tag: 'そっと存在を思い出す',
    title: 'おかえり。今夜はどうだった?',
    body: '昨夜は来られなかったね。大丈夫、また今夜から。開いても、閉じてもいい。',
    time: '23:10',
  },
];

function NotifCard({ tone, tint, big }) {
  const c = window.NL.color;
  return (
    <div style={{
      background: 'rgba(30,40,56,0.62)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      borderRadius: 22, border: `0.5px solid rgba(255,255,255,0.06)`,
      padding: 15, display: 'flex', flexDirection: 'column', gap: 6,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <NLMark size={22} tint={tint} />
        <span style={{ fontFamily: window.NL.latin, fontSize: 12, letterSpacing: 1, color: c.textSecondary, textTransform: 'uppercase', fontWeight: 500 }}>NightLock</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontFamily: window.NL.jp, fontSize: 12, color: c.textTertiary }}>{tone.time}</span>
      </div>
      <p style={{ margin: '2px 0 0', fontFamily: window.NL.jp, fontSize: 15, fontWeight: 500, color: c.textPrimary, lineHeight: 1.45 }}>{tone.title}</p>
      <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: 13.5, color: c.textSecondary, lineHeight: 1.55 }}>{tone.body}</p>
    </div>
  );
}

function LockScreen({ accent = 'amber', toneKey = 'invite', onOpen }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C' };
  const tone = TONES.find(t => t.key === toneKey) || TONES[0];
  const tappable = typeof onOpen === 'function';
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '60px 14px 16px' }}>
      {/* clock */}
      <div style={{ textAlign: 'center', marginTop: 18 }}>
        <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: 15, color: c.textSecondary, letterSpacing: 1 }}>6月1日(日)</p>
        <p style={{ margin: '2px 0 0', fontFamily: window.NL.latin, fontSize: 78, fontWeight: 500, color: c.textPrimary, letterSpacing: -1, lineHeight: 1.05 }}>{tone.time}</p>
      </div>
      <div style={{ flex: 1 }} />
      {/* tag for the sample */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
        <span style={{ fontFamily: window.NL.jp, fontSize: 12, color: ac.main, border: `1px solid ${c.hairline}`, borderRadius: 99, padding: '5px 12px', background: 'rgba(14,20,32,0.5)' }}>{tone.tag}</span>
      </div>
      <div style={{ cursor: tappable ? 'pointer' : 'default' }} onClick={tappable ? onOpen : undefined}>
        <NotifCard tone={tone} tint={ac.main} />
        {tappable && <p style={{ margin: '10px 0 0', textAlign: 'center', fontFamily: window.NL.jp, fontSize: 12, color: c.textTertiary }}>通知をタップして開く</p>}
      </div>
      {/* bottom affordances */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 18px 4px' }}>
        <div style={{ width: 38, height: 38, borderRadius: 99, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm3 8H9V7a3 3 0 0 1 6 0Z" fill={c.textSecondary}/></svg>
        </div>
        <button onClick={tappable ? onOpen : undefined} style={{ width: 38, height: 38, borderRadius: 99, border: 'none', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: tappable ? 'pointer' : 'default', padding: 0 }}>
          <NLMark size={18} tint={ac.main} />
        </button>
      </div>
    </div>
  );
}

// ── In-app reminder settings preview ──
const REMIND_OPTS = ['今すぐ', '23:30', '24:00', '0:30', '決めない'];

function ReminderSettings({ accent = 'amber' }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const [on, setOn] = useStateN(true);
  const [when, setWhen] = useStateN('24:00');
  const [tone, setTone] = useStateN('invite');

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <div style={{ padding: '60px 22px 40px' }}>
        <p style={{ margin: '0 0 4px', fontFamily: window.NL.latin, fontSize: 12, letterSpacing: 2.5, color: c.textTertiary, textTransform: 'uppercase' }}>Settings</p>
        <h1 style={{ margin: '0 0 6px', fontFamily: window.NL.jp, fontSize: window.NL.fs.lg, fontWeight: 500, color: c.textPrimary, letterSpacing: 0.5 }}>夜のリマインダー</h1>
        <p style={{ margin: '0 0 24px', fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>急かすためではなく、戻る場所を思い出すために。いつでも切れます。</p>

        {/* toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 18, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, marginBottom: 14 }}>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>リマインダー</p>
            <p style={{ margin: '4px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>{on ? '宣言した時刻にそっと届きます' : '通知は届きません'}</p>
          </div>
          <button onClick={() => setOn(v => !v)} style={{ width: 52, height: 31, borderRadius: 99, border: 'none', padding: 3, cursor: 'pointer', background: on ? ac.main : c.accentNavy, display: 'flex', justifyContent: on ? 'flex-end' : 'flex-start' }}>
            <span style={{ width: 25, height: 25, borderRadius: 99, background: '#fff' }} />
          </button>
        </div>

        {/* time */}
        <div style={{ padding: 18, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, marginBottom: 14, opacity: on ? 1 : 0.4, pointerEvents: on ? 'auto' : 'none' }}>
          <p style={{ margin: '0 0 14px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>届く時間</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {REMIND_OPTS.map(o => (
              <button key={o} onClick={() => setWhen(o)} style={{
                minHeight: 42, padding: '8px 16px', borderRadius: window.NL.radius.chip,
                border: `1px solid ${when === o ? ac.main : c.hairline}`,
                background: when === o ? ac.soft : c.bgElevated,
                color: when === o ? c.textPrimary : c.textSecondary,
                fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, cursor: 'pointer',
              }}>{o}</button>
            ))}
          </div>
        </div>

        {/* tone picker */}
        <div style={{ padding: 18, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, opacity: on ? 1 : 0.4, pointerEvents: on ? 'auto' : 'none' }}>
          <p style={{ margin: '0 0 6px', fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>言葉のトーン</p>
          <p style={{ margin: '0 0 14px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>その日の自分に合う言葉を選べます</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {TONES.map(t => (
              <button key={t.key} onClick={() => setTone(t.key)} style={{
                textAlign: 'left', padding: '14px 16px', borderRadius: window.NL.radius.control,
                border: `1px solid ${tone === t.key ? ac.main : c.hairline}`,
                background: tone === t.key ? ac.soft : c.bgElevated, cursor: 'pointer',
              }}>
                <p style={{ margin: '0 0 4px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: tone === t.key ? ac.main : c.textTertiary }}>{t.tag}</p>
                <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textPrimary, lineHeight: 1.5 }}>{t.title}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.LockScreen = LockScreen;
window.ReminderSettings = ReminderSettings;
window.NL_TONES = TONES;
