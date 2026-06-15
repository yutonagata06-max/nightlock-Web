import { useState } from 'react';
import { theme as t } from '../theme.js';
import { NL_DATA } from '../data/mockData.js';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

function CalGrid({ nights, firstWeekday, ac }) {
  const c = t.color;
  const blanks = Array.from({ length: firstWeekday });
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
        {WEEKDAYS.map(d => (
          <div key={d} style={{ textAlign: 'center', fontSize: t.fs.xs, color: c.textTertiary, padding: '4px 0', fontFamily: t.jp }}>{d}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {blanks.map((_, i) => <div key={`b${i}`} />)}
        {nights.map(n => {
          const mood = NL_DATA.MOODS[n.mood];
          return (
            <div key={n.d} style={{
              aspectRatio: '1',
              borderRadius: t.radius.chip,
              background: n.in
                ? (n.kept ? ac.soft : c.bgElevated)
                : 'transparent',
              border: `1px solid ${n.in ? (n.kept ? ac.main + '44' : c.hairline) : 'transparent'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', flexDirection: 'column', gap: 2,
            }}>
              <span style={{ fontSize: 10, color: n.in ? c.textSecondary : c.textTertiary, fontFamily: t.latin }}>{n.d}</span>
              {n.in && mood && (
                <div style={{ width: 5, height: 5, borderRadius: 99, background: mood.hue }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NightRow({ night, ac }) {
  const c = t.color;
  const mood = NL_DATA.MOODS[night.mood];
  return (
    <div style={{
      background: c.bgElevated, borderRadius: t.radius.card,
      padding: '12px 14px', marginBottom: 8,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 99,
          background: mood?.hue ? mood.hue + '22' : c.bgBase,
          border: `1.5px solid ${mood?.hue || c.hairline}55`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: t.fs.xs, color: mood?.hue || c.textTertiary,
          fontFamily: t.jp, flexShrink: 0,
        }}>{night.d}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 2 }}>
            <span style={{ fontSize: t.fs.xs, color: c.textSecondary, fontFamily: t.jp }}>{mood?.label}</span>
            <span style={{ fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.jp }}>画面: {night.screen}</span>
            <span style={{ fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.latin }}>就寝: {night.bed}</span>
          </div>
          {night.note ? (
            <div style={{ fontSize: t.fs.xs, color: c.textTertiary, lineHeight: 1.5, fontFamily: t.jp }}>{night.note}</div>
          ) : null}
        </div>
        {night.kept && (
          <div style={{ fontSize: 10, color: ac.main, fontFamily: t.jp, flexShrink: 0 }}>✓ 達成</div>
        )}
      </div>
    </div>
  );
}

function MoodBar({ moodKey, count, max, ac }) {
  const mood = NL_DATA.MOODS[moodKey];
  if (!mood) return null;
  const c = t.color;
  const pct = max > 0 ? (count / max) * 100 : 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
      <div style={{ width: 48, fontSize: t.fs.xs, color: c.textSecondary, fontFamily: t.jp }}>{mood.label}</div>
      <div style={{ flex: 1, height: 6, background: c.bgBase, borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: mood.hue, borderRadius: 99 }} />
      </div>
      <div style={{ width: 20, textAlign: 'right', fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.latin }}>{count}</div>
    </div>
  );
}

export default function RecordsScreen({ accent = 'amber', empty = false }) {
  const ac = t.accents[accent] || t.accents.amber;
  const c = t.color;
  const [view, setView] = useState('calendar');
  const { nights, stats, monthLabel, firstWeekday } = NL_DATA;
  const presentNights = nights.filter(n => n.in).reverse();
  const maxMood = Math.max(...Object.values(stats.moodCounts));

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      fontFamily: t.jp, overflowY: 'auto',
    }}>
      <div style={{ padding: '52px 24px 16px' }}>
        <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: c.textPrimary, marginBottom: 2 }}>記録</div>
        <div style={{ fontSize: t.fs.xs, color: c.textTertiary }}>{monthLabel}</div>
      </div>

      <div style={{ display: 'flex', gap: 0, padding: '0 24px', borderBottom: `1px solid ${c.hairline}`, marginBottom: 16 }}>
        {['calendar', 'list', 'stats'].map((v, i) => {
          const labels = ['カレンダー', 'リスト', '統計'];
          const active = view === v;
          return (
            <button key={v} onClick={() => setView(v)} style={{
              flex: 1, padding: '10px 0',
              border: 'none', background: 'transparent',
              borderBottom: `2px solid ${active ? ac.main : 'transparent'}`,
              color: active ? ac.main : c.textTertiary,
              fontFamily: t.jp, fontSize: t.fs.xs, cursor: 'pointer',
            }}>{labels[i]}</button>
          );
        })}
      </div>

      <div style={{ padding: '0 24px', flex: 1 }}>
        {view === 'calendar' && (
          <CalGrid nights={nights} firstWeekday={firstWeekday} ac={ac} />
        )}

        {view === 'list' && (
          empty ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: c.textTertiary, fontSize: t.fs.sm }}>
              まだ記録がありません
            </div>
          ) : (
            presentNights.map((n, i) => <NightRow key={i} night={n} ac={ac} />)
          )
        )}

        {view === 'stats' && (
          <div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <div style={{ flex: 1, background: c.bgElevated, borderRadius: t.radius.card, padding: '14px 16px' }}>
                <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 6 }}>記録した夜</div>
                <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: ac.main, fontFamily: t.latin }}>{stats.present}<span style={{ fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.jp }}> / {stats.total}</span></div>
              </div>
              <div style={{ flex: 1, background: c.bgElevated, borderRadius: t.radius.card, padding: '14px 16px' }}>
                <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 6 }}>目標達成率</div>
                <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: ac.main, fontFamily: t.latin }}>{stats.keptRate}%</div>
              </div>
            </div>

            <div style={{ background: c.bgElevated, borderRadius: t.radius.card, padding: '16px 20px', marginBottom: 16 }}>
              <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 14 }}>気分の分布</div>
              {Object.entries(stats.moodCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([key, count]) => (
                  <MoodBar key={key} moodKey={key} count={count} max={maxMood} ac={ac} />
                ))}
            </div>

            <div style={{ background: c.bgElevated, borderRadius: t.radius.card, padding: '16px 20px' }}>
              <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 14 }}>画面時間</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['短かった', 'ふつう', '長かった'].map(label => {
                  const count = stats.screenCounts[label] || 0;
                  const pct = stats.present > 0 ? Math.round((count / stats.present) * 100) : 0;
                  return (
                    <div key={label} style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: ac.main, fontFamily: t.latin }}>{pct}%</div>
                      <div style={{ fontSize: t.fs.xs, color: c.textSecondary, marginTop: 4 }}>{label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}
