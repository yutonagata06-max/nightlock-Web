// 自分 — profile + settings hub. Account, reminders, theme (accent), privacy.
const { useState: useStateProf } = React;

function Row({ icon, label, value, onClick, danger }) {
  const c = window.NL.color;
  return (
    <button onClick={onClick} style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px',
      border: 'none', background: 'transparent', cursor: onClick ? 'pointer' : 'default', textAlign: 'left',
    }}>
      <span style={{ width: 26, display: 'flex', justifyContent: 'center', flexShrink: 0 }}>{icon}</span>
      <span style={{ flex: 1, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: danger ? c.danger : c.textPrimary }}>{label}</span>
      {value && <span style={{ fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textTertiary }}>{value}</span>}
      {onClick && !danger && <svg width="7" height="12" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke={c.textTertiary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
    </button>
  );
}

function ProfileScreen({ accent = 'amber' }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const D = window.NL_DATA;
  const ic = (path) => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={c.textSecondary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{path}</svg>;
  const divider = <div style={{ height: 1, background: c.hairline, marginLeft: 58 }} />;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <div style={{ padding: '58px 22px 28px' }}>
        <h1 style={{ margin: '0 0 22px', fontFamily: window.NL.jp, fontSize: window.NL.fs.lg, fontWeight: 500, color: c.textPrimary, letterSpacing: 0.5 }}>自分</h1>

        {/* identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 20, background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, marginBottom: 14 }}>
          <div style={{ width: 58, height: 58, borderRadius: 99, background: ac.main, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: window.NL.jp, fontSize: 22, fontWeight: 500, color: ac.ink, flexShrink: 0 }}>私</div>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontFamily: window.NL.jp, fontSize: window.NL.fs.md, color: c.textPrimary }}>あなた</p>
            <p style={{ margin: '4px 0 0', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary }}>pod「しずく」· 戻ってきた証 <span style={{ fontFamily: window.NL.latin, color: c.green }}>{D.stats.present}</span> 夜</p>
          </div>
        </div>

        {/* settings group 1 */}
        <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, overflow: 'hidden', marginBottom: 14 }}>
          <Row icon={ic(<React.Fragment><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></React.Fragment>)} label="アカウント" value="未設定" onClick={() => {}} />
          {divider}
          <Row icon={ic(<React.Fragment><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></React.Fragment>)} label="夜のリマインダー" value="24:00" onClick={() => {}} />
          {divider}
          <Row icon={ic(<React.Fragment><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18 4.5 9 0 0 0 0-18"/></React.Fragment>)} label="テーマ（差し色）" value={accent === 'amber' ? 'アンバー' : accent === 'green' ? 'グリーン' : 'ネイビー'} onClick={() => {}} />
        </div>

        {/* theme swatches inline (mirrors the Tweak) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, marginBottom: 14 }}>
          <span style={{ flex: 1, fontFamily: window.NL.jp, fontSize: window.NL.fs.sm, color: c.textSecondary }}>差し色を選ぶ</span>
          {[{ k: 'amber', h: '#D6A35C' }, { k: 'green', h: '#7FA98C' }, { k: 'navy', h: '#8FA0CF' }].map(o => (
            <div key={o.k} style={{ width: 26, height: 26, borderRadius: 99, background: o.h, border: accent === o.k ? `2px solid ${c.textPrimary}` : `2px solid transparent`, boxShadow: accent === o.k ? `0 0 0 1.5px ${o.h}` : 'none' }} />
          ))}
        </div>
        <p style={{ margin: '0 0 22px', fontFamily: window.NL.jp, fontSize: window.NL.fs.xs, color: c.textTertiary, lineHeight: 1.6, paddingLeft: 4 }}>※ 差し色はツールバーの Tweaks からも切り替えられます</p>

        {/* settings group 2 */}
        <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, overflow: 'hidden', marginBottom: 22 }}>
          <Row icon={ic(<React.Fragment><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></React.Fragment>)} label="プライバシー" value="記録は非公開" onClick={() => {}} />
          {divider}
          <Row icon={ic(<React.Fragment><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></React.Fragment>)} label="NightLock について" onClick={() => {}} />
        </div>

        <div style={{ background: c.bgSurface, borderRadius: window.NL.radius.card, border: `1px solid ${c.hairline}`, overflow: 'hidden' }}>
          <Row icon={ic(<React.Fragment><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke={c.danger}/></React.Fragment>)} label="サインアウト" onClick={() => {}} danger />
        </div>

        <p style={{ margin: '24px 0 0', textAlign: 'center', fontFamily: window.NL.latin, fontSize: 11, letterSpacing: 1, color: c.textTertiary }}>NightLock · v0.4</p>
      </div>
    </div>
  );
}

window.ProfileScreen = ProfileScreen;
