import { useState } from 'react';
import { theme as t } from '../theme.js';
import { NL_DATA } from '../data/mockData.js';

export default function HomeScreen({ accent = 'amber', empty = false, goto }) {
  const c = t.color;
  const ac = t.accents[accent] || t.accents.amber;
  const D = NL_DATA;
  const [checked, setChecked] = useState(false);

  if (empty) {
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', padding: '60px 24px 24px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ width: 96, height: 96, position: 'relative', marginBottom: 32 }}>
            <div className="nl-breath" style={{ position: 'absolute', inset: 0, borderRadius: 99, background: `radial-gradient(circle at 50% 50%, ${ac.main}55, transparent 70%)` }} />
            <div style={{ position: 'absolute', inset: 30, borderRadius: 99, border: `1px solid ${ac.main}`, opacity: 0.5 }} />
          </div>
          <h1 style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.5 }}>最初の夜を、<br/>そっと始めよう。</h1>
          <p style={{ margin: '16px 0 0', maxWidth: 264, fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.8 }}>まだ記録はありません。今夜のチェックインが、最初のひとつになります。うまくいかなくても大丈夫。</p>
        </div>
        <button onClick={() => goto?.('checkin')} style={{ width: '100%', minHeight: 54, borderRadius: t.radius.control, border: 'none', background: ac.main, color: ac.ink, fontFamily: t.jp, fontSize: t.fs.md, fontWeight: 500, cursor: 'pointer', letterSpacing: 0.5 }}>今夜をチェックイン</button>
        <p style={{ margin: '14px 0 0', textAlign: 'center', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>pod「しずく」の仲間が、静かに待っています</p>
      </div>
    );
  }

  const recent = D.nights.slice(-7);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <div style={{ padding: '58px 22px 28px' }}>
        <p style={{ margin: '0 0 4px', fontFamily: t.latin, fontSize: 12, letterSpacing: 2.5, color: c.textTertiary, textTransform: 'uppercase' }}>Mon · 6/15 · 23:14</p>
        <h1 style={{ margin: '0 0 22px', fontFamily: t.jp, fontSize: t.fs.xl, fontWeight: 500, color: c.textPrimary, lineHeight: 1.4, letterSpacing: 0.5 }}>こんばんは。<br/>今夜も、そっと閉じよう。</h1>

        {/* tonight status card */}
        <div style={{ background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}`, padding: 20, marginBottom: 14 }}>
          {!checked ? (
            <>
              <p style={{ margin: '0 0 4px', fontFamily: t.jp, fontSize: t.fs.md, fontWeight: 500, color: c.textPrimary }}>今夜のチェックイン</p>
              <p style={{ margin: '0 0 16px', fontFamily: t.jp, fontSize: t.fs.sm, color: c.textSecondary, lineHeight: 1.7 }}>まだ今夜は来ていないね。30秒、置いていきませんか。</p>
              <button onClick={() => goto?.('checkin')} style={{ width: '100%', minHeight: 50, borderRadius: t.radius.control, border: 'none', background: ac.main, color: ac.ink, fontFamily: t.jp, fontSize: t.fs.md, fontWeight: 500, cursor: 'pointer' }}>チェックインを始める</button>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 99, background: c.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4L19 7"/></svg>
              </div>
              <div>
                <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.md, color: c.textPrimary }}>今夜は、来られた。</p>
                <p style={{ margin: '3px 0 0', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>おやすみの準備ができたら、画面を閉じて。</p>
              </div>
            </div>
          )}
        </div>

        {/* two stat cards */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
          <div style={{ flex: 1, background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}`, padding: '18px 18px' }}>
            <p style={{ margin: '0 0 6px', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>戻ってきた証</p>
            <p style={{ margin: 0, fontFamily: t.latin, fontSize: 26, fontWeight: 600, color: c.green }}>{D.stats.present}<span style={{ fontFamily: t.jp, fontSize: 13, color: c.textSecondary, fontWeight: 400 }}> 夜</span></p>
            <p style={{ margin: '4px 0 0', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>今月</p>
          </div>
          <div style={{ flex: 1, background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}`, padding: '18px 18px' }}>
            <p style={{ margin: '0 0 6px', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>最近の気持ち</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: 99, background: D.MOODS[D.stats.topMood].hue }} />
              <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.md, color: c.textPrimary }}>{D.MOODS[D.stats.topMood].label}</p>
            </div>
            <p style={{ margin: '8px 0 0', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>がいちばん多い</p>
          </div>
        </div>

        {/* 7-day strip */}
        <div style={{ background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}`, padding: '18px 18px', marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
            <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.sm, color: c.textPrimary }}>この1週間</p>
            <button onClick={() => goto?.('records')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontFamily: t.jp, fontSize: t.fs.xs, color: ac.main }}>記録を見る →</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {recent.map(n => (
              <div key={n.d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 22, height: 22, borderRadius: 99, background: n.in ? D.MOODS[n.mood]?.hue : 'transparent', border: n.in ? 'none' : `1.5px dashed ${c.hairline}`, opacity: n.in ? 1 : 0.7 }} />
                <span style={{ fontFamily: t.latin, fontSize: 11, color: c.textTertiary }}>{n.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* pod glance */}
        <button onClick={() => goto?.('pods')} style={{ width: '100%', textAlign: 'left', background: c.bgSurface, borderRadius: t.radius.card, border: `1px solid ${c.hairline}`, padding: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex' }}>
            {['#7FA98C', '#8390A8', '#7E89C0'].map((h, i) => (
              <div key={i} style={{ width: 32, height: 32, borderRadius: 99, background: h, marginLeft: i === 0 ? 0 : -8, border: `2px solid ${c.bgSurface}` }} />
            ))}
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontFamily: t.jp, fontSize: t.fs.sm, color: c.textPrimary }}>pod「しずく」</p>
            <p style={{ margin: '3px 0 0', fontFamily: t.jp, fontSize: t.fs.xs, color: c.textTertiary }}>今夜 <span style={{ fontFamily: t.latin, color: c.green }}>4</span> 人がもう来ている</p>
          </div>
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke={c.textTertiary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  );
}
