import { theme as t } from '../theme.js';

const MY_POD = {
  name: 'みなも',
  theme: '夜更かしを減らしたい',
  members: 7,
  checkedIn: 5,
  streak: 12,
  faces: [
    { n: 'み', hue: '#7FA98C' }, { n: 'K', hue: '#8390A8' },
    { n: 'ゆ', hue: '#B89A6A' }, { n: 'R', hue: '#7E89C0' },
    { n: 'あ', hue: '#C08071' }, { n: 'と', hue: '#7FA98C' },
  ],
};

const EXPLORE = [
  { name: 'しずく',   theme: '考えすぎて眠れない',     members: 5, open: true },
  { name: 'よあけ',   theme: 'スマホを置いて眠りたい', members: 8, open: false },
  { name: 'あさぎ',   theme: '朝型に戻したい',         members: 4, open: true },
  { name: 'つきかげ', theme: '深夜の孤独を手放したい', members: 6, open: true },
];

function FaceStack({ faces, size = 28 }) {
  return (
    <div style={{ display: 'flex', marginLeft: 4 }}>
      {faces.slice(0, 5).map((f, i) => (
        <div key={i} style={{
          width: size, height: size, borderRadius: 99,
          background: f.hue + '33', border: `2px solid ${f.hue}55`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, color: f.hue, fontFamily: t.jp, fontWeight: 600,
          marginLeft: i === 0 ? 0 : -8, zIndex: 5 - i,
          position: 'relative',
        }}>{f.n}</div>
      ))}
    </div>
  );
}

export default function PodsScreen({ accent = 'amber' }) {
  const ac = t.accents[accent] || t.accents.amber;
  const c = t.color;

  return (
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      fontFamily: t.jp, overflowY: 'auto',
    }}>
      <div style={{ padding: '52px 24px 20px' }}>
        <div style={{ fontSize: t.fs.lg, fontWeight: 600, color: c.textPrimary, marginBottom: 2 }}>pod</div>
        <div style={{ fontSize: t.fs.xs, color: c.textTertiary }}>仲間と夜を共にする</div>
      </div>

      <div style={{ padding: '0 24px', marginBottom: 24 }}>
        <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 10 }}>あなたの pod</div>
        <div style={{
          background: ac.soft,
          border: `1.5px solid ${ac.main}55`,
          borderRadius: t.radius.card,
          padding: '18px 20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: t.fs.md, fontWeight: 600, color: ac.main, marginBottom: 4 }}>{MY_POD.name}</div>
              <div style={{ fontSize: t.fs.xs, color: c.textSecondary }}>{MY_POD.theme}</div>
            </div>
            <div style={{
              background: ac.main, color: ac.ink,
              fontSize: t.fs.xs, fontFamily: t.latin, fontWeight: 600,
              padding: '4px 10px', borderRadius: 99,
            }}>{MY_POD.streak}日</div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <FaceStack faces={MY_POD.faces} />
            <div style={{ fontSize: t.fs.xs, color: c.textSecondary }}>
              今夜 <span style={{ color: ac.main, fontFamily: t.latin }}>{MY_POD.checkedIn}</span>/{MY_POD.members} 人済み
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 24px' }}>
        <div style={{ fontSize: t.fs.xs, color: c.textTertiary, marginBottom: 10 }}>ほかの pod を見る</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {EXPLORE.map(pod => (
            <div key={pod.name} style={{
              background: c.bgElevated, borderRadius: t.radius.card,
              padding: '14px 16px',
              opacity: pod.open ? 1 : 0.6,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <div style={{ fontSize: t.fs.sm, fontWeight: 600, color: c.textPrimary }}>{pod.name}</div>
                <div style={{
                  fontSize: 10, padding: '3px 8px', borderRadius: 99,
                  background: pod.open ? c.bgBase : c.hairline,
                  color: pod.open ? c.textSecondary : c.textTertiary,
                  border: `1px solid ${pod.open ? c.hairline : 'transparent'}`,
                }}>
                  {pod.open ? `空き ${pod.members < 8 ? 8 - pod.members : 0}` : '満員'}
                </div>
              </div>
              <div style={{ fontSize: t.fs.xs, color: c.textSecondary, marginBottom: 8 }}>{pod.theme}</div>
              <div style={{ fontSize: t.fs.xs, color: c.textTertiary, fontFamily: t.latin }}>{pod.members}人参加中</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}
