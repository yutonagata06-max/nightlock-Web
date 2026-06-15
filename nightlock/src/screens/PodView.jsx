import { useState } from 'react';
import { theme as t } from '../theme.js';
import { NL_DATA } from '../data/mockData.js';

const MEMBERS = [
  { n: 'み', hue: '#7FA98C', streak: 12, lastMood: 'calm',     bedTime: '23:30', checkedIn: true },
  { n: 'K', hue: '#8390A8', streak: 5,  lastMood: 'foggy',    bedTime: '24:00', checkedIn: true },
  { n: 'ゆ', hue: '#B89A6A', streak: 8,  lastMood: 'tired',    bedTime: '23:00', checkedIn: true },
  { n: 'R', hue: '#7E89C0', streak: 3,  lastMood: 'lonely',   bedTime: '0:30',  checkedIn: false },
  { n: 'あ', hue: '#C08071', streak: 15, lastMood: 'restless', bedTime: '決めない', checkedIn: true },
  { n: 'と', hue: '#7FA98C', streak: 1,  lastMood: 'calm',     bedTime: '23:30', checkedIn: false },
];

const ACTIVITY = [
  { type: 'checkin', n: 'み', hue: '#7FA98C', time: '23:18', msg: 'チェックイン' },
  { type: 'checkin', n: 'K', hue: '#8390A8', time: '23:04', msg: 'チェックイン' },
  { type: 'react',   n: 'ゆ', hue: '#B89A6A', time: '22:51', msg: 'R さんの記録に ♡' },
  { type: 'checkin', n: 'あ', hue: '#C08071', time: '22:47', msg: 'チェックイン' },
  { type: 'checkin', n: 'ゆ', hue: '#B89A6A', time: '22:33', msg: 'チェックイン' },
];

function Avatar({ n, hue, size = 44, streak }) {
  const c = t.color;
  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      <div style={{
        width: size, height: size, borderRadius: 99,
        background: hue + '33', border: `2px solid ${hue}66`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.35, color: hue, fontFamily: t.jp, fontWeight: 600,
      }}>{n}</div>
      {streak != null && (
        <div style={{
          position: 'absolute', bottom: -4, right: -4,
          background: c.bgBase, borderRadius: 99,
          fontSize: 9, color: c.textTertiary,
          padding: '1px 4px', border: `1px solid ${c.hairline}`,
          fontFamily: t.latin,
        }}>{streak}</div>
      )}
    </div>
  );
}

export default function PodView({ accent = 'amber' }) {
  const ac = t.accents[accent] || t.accents.amber;
  const c = t.color;
  const [tab, setTab] = useState('tonight');
  const checkedIn = MEMBERS.filter(m => m.checkedIn).length;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      fontFamily: t.jp, overflowY: 'auto',
    }}>
      <div style={{ padding: '52px 24px 16px' }}>
        <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 4 }}>あなたのpod</div>
        <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: c.textPrimary, marginBottom: 2 }}>みなも</div>
        <div style={{ fontSize: t.fs.xs, color: c.textSecondary }}>
          今夜 {checkedIn}/{MEMBERS.length} 人がチェックイン済み
        </div>
      </div>

      <div style={{ display: 'flex', gap: 0, padding: '0 24px', borderBottom: `1px solid ${c.hairline}` }}>
        {['tonight', 'members', 'history'].map((tb, i) => {
          const labels = ['今夜', 'メンバー', '履歴'];
          const active = tab === tb;
          return (
            <button key={tb} onClick={() => setTab(tb)} style={{
              flex: 1, padding: '10px 0',
              border: 'none', background: 'transparent',
              borderBottom: `2px solid ${active ? ac.main : 'transparent'}`,
              color: active ? ac.main : c.textTertiary,
              fontFamily: t.jp, fontSize: t.fs.xs, cursor: 'pointer',
              transition: 'all 0.2s',
            }}>
              {labels[i]}
            </button>
          );
        })}
      </div>

      <div style={{ flex: 1, padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {tab === 'tonight' && (
          <>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
              {MEMBERS.map((m, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ opacity: m.checkedIn ? 1 : 0.4 }}>
                    <Avatar n={m.n} hue={m.hue} size={48} />
                  </div>
                  <div style={{
                    width: 8, height: 8, borderRadius: 99,
                    background: m.checkedIn ? ac.main : c.hairline,
                  }} />
                </div>
              ))}
            </div>

            <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginTop: 8, marginBottom: 8 }}>最近の動き</div>
            {ACTIVITY.map((a, i) => (
              <div key={i} style={{
                display: 'flex', gap: 12, alignItems: 'center',
                padding: '10px 14px',
                background: c.bgElevated, borderRadius: t.radius.chip,
              }}>
                <Avatar n={a.n} hue={a.hue} size={32} />
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: t.fs.xs, color: c.textSecondary }}>{a.msg}</span>
                </div>
                <div style={{ fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.latin }}>{a.time}</div>
              </div>
            ))}
          </>
        )}

        {tab === 'members' && MEMBERS.map((m, i) => {
          const mood = NL_DATA.MOODS[m.lastMood];
          return (
            <div key={i} style={{
              background: c.bgElevated, borderRadius: t.radius.card,
              padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'center',
            }}>
              <Avatar n={m.n} hue={m.hue} size={44} streak={m.streak} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: t.fs.xs, color: c.textSecondary }}>
                    {m.checkedIn ? 'チェックイン済み' : 'まだ'}
                  </span>
                  <span style={{ fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.latin }}>{m.bedTime}</span>
                </div>
                {mood && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 6, height: 6, borderRadius: 99, background: mood.hue }} />
                    <span style={{ fontSize: t.fs.xs, color: c.textTertiary }}>{mood.label}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {tab === 'history' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 4 }}>直近7日間のチェックイン率</div>
            {MEMBERS.map((m, i) => {
              const rate = Math.floor(Math.random() * 40) + 60;
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Avatar n={m.n} hue={m.hue} size={32} />
                  <div style={{ flex: 1, height: 6, background: c.bgBase, borderRadius: 99 }}>
                    <div style={{ width: `${rate}%`, height: '100%', background: m.hue, borderRadius: 99 }} />
                  </div>
                  <div style={{ fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.latin, width: 32, textAlign: 'right' }}>{rate}%</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
