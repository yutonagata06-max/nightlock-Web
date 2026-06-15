import { useState } from 'react';
import { theme as t } from '../theme.js';
import { NL_DATA } from '../data/mockData.js';
import { ReminderSettings } from './LockScreen.jsx';

function Row({ label, value, ac, border }) {
  const c = t.color;
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 0',
      borderBottom: border ? `1px solid ${c.hairline}` : 'none',
    }}>
      <span style={{ fontSize: t.fs.sm, color: c.textSecondary, fontFamily: t.jp }}>{label}</span>
      <span style={{ fontSize: t.fs.sm, color: value ? ac.main : c.textTertiary, fontFamily: t.latin, fontWeight: value ? 500 : 400 }}>
        {value || '—'}
      </span>
    </div>
  );
}

export default function ProfileScreen({ accent = 'amber' }) {
  const ac = t.accents[accent] || t.accents.amber;
  const c = t.color;
  const { stats } = NL_DATA;
  const [showReminder, setShowReminder] = useState(false);

  if (showReminder) {
    return (
      <div style={{ position: 'absolute', inset: 0 }}>
        <ReminderSettings accent={accent} />
        <button onClick={() => setShowReminder(false)} style={{
          position: 'absolute', top: 52, right: 24,
          background: 'transparent', border: 'none',
          color: ac.main, fontFamily: t.jp, fontSize: t.fs.xs, cursor: 'pointer',
        }}>← 戻る</button>
      </div>
    );
  }

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      fontFamily: t.jp, overflowY: 'auto',
    }}>
      <div style={{ padding: '52px 24px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 99,
            background: ac.soft, border: `2px solid ${ac.main}66`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: t.fs.lg, color: ac.main,
          }}>🌙</div>
          <div>
            <div style={{ fontSize: t.fs.md, fontWeight: 600, color: c.textPrimary }}>ゲストユーザー</div>
            <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginTop: 2 }}>pod: みなも</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <div style={{ flex: 1, background: c.bgElevated, borderRadius: t.radius.card, padding: '14px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: ac.main, fontFamily: t.latin }}>{stats.present}</div>
            <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginTop: 4 }}>記録した夜</div>
          </div>
          <div style={{ flex: 1, background: c.bgElevated, borderRadius: t.radius.card, padding: '14px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: ac.main, fontFamily: t.latin }}>{stats.keptRate}%</div>
            <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginTop: 4 }}>目標達成率</div>
          </div>
          <div style={{ flex: 1, background: c.bgElevated, borderRadius: t.radius.card, padding: '14px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: ac.main, fontFamily: t.latin }}>{stats.missed}</div>
            <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginTop: 4 }}>休んだ夜</div>
          </div>
        </div>

        <div style={{ background: c.bgElevated, borderRadius: t.radius.card, padding: '0 16px', marginBottom: 16 }}>
          <Row label="目標就寝時刻" value="23:30" ac={ac} border />
          <Row label="通知時刻" value="23:00" ac={ac} border />
          <Row label="一番多い気分" value={NL_DATA.MOODS[stats.topMood]?.label} ac={ac} border={false} />
        </div>

        <button onClick={() => setShowReminder(true)} style={{
          width: '100%', padding: '14px 16px',
          background: c.bgElevated, borderRadius: t.radius.card,
          border: 'none', cursor: 'pointer',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 10,
        }}>
          <span style={{ fontSize: t.fs.sm, color: c.textPrimary, fontFamily: t.jp }}>通知の設定</span>
          <span style={{ color: c.textTertiary }}>›</span>
        </button>

        <div style={{ background: c.bgElevated, borderRadius: t.radius.card, overflow: 'hidden' }}>
          {['アカウント設定', 'プライバシー', 'ヘルプ', 'フィードバックを送る'].map((item, i, arr) => (
            <button key={item} style={{
              width: '100%', padding: '14px 16px',
              background: 'transparent', border: 'none',
              borderBottom: i < arr.length - 1 ? `1px solid ${c.hairline}` : 'none',
              cursor: 'pointer',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontSize: t.fs.sm, color: c.textPrimary, fontFamily: t.jp }}>{item}</span>
              <span style={{ color: c.textTertiary }}>›</span>
            </button>
          ))}
        </div>

        <button style={{
          width: '100%', padding: '14px 16px',
          background: 'transparent', border: 'none',
          cursor: 'pointer', marginTop: 16,
          textAlign: 'center',
        }}>
          <span style={{ fontSize: t.fs.sm, color: c.danger, fontFamily: t.jp }}>ログアウト</span>
        </button>
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}
