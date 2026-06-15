// App shell — bottom tab bar tying the screens together.
// Tabs: ホーム / 記録 / pod / 自分. Accepts `empty` for first-day state.
const { useState: useStateShell } = React;

function TabIcon({ name, active, color }) {
  const s = { width: 24, height: 24, fill: 'none', stroke: color, strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (name === 'home') return (
    <svg {...s} viewBox="0 0 24 24"><path d="M20 15.5A8.5 8.5 0 1 1 11 4a6.7 6.7 0 0 0 9 11.5Z" fill={active ? color : 'none'} fillOpacity={active ? 0.16 : 0}/></svg>
  );
  if (name === 'records') return (
    <svg {...s} viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M8 3v3M16 3v3"/><circle cx="8" cy="13" r="0.6" fill={color} stroke="none"/><circle cx="12" cy="13" r="0.6" fill={color} stroke="none"/><circle cx="16" cy="13" r="0.6" fill={color} stroke="none"/><circle cx="8" cy="16.5" r="0.6" fill={color} stroke="none"/><circle cx="12" cy="16.5" r="0.6" fill={color} stroke="none"/></svg>
  );
  if (name === 'pods') return (
    <svg {...s} viewBox="0 0 24 24"><circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="10.5" r="2.3"/><path d="M16 15.2a4.7 4.7 0 0 1 4.5 3.8"/></svg>
  );
  return (
    <svg {...s} viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
  );
}

const TABS = [
  { key: 'home', label: 'ホーム', icon: 'home' },
  { key: 'records', label: '記録', icon: 'records' },
  { key: 'pods', label: 'pod', icon: 'pods' },
  { key: 'profile', label: '自分', icon: 'profile' },
];

function AppShell({ accent = 'amber', empty = false, start = 'home' }) {
  const c = window.NL.color;
  const ac = (window.NL_ACCENTS && window.NL_ACCENTS[accent]) || { main: '#D6A35C', soft: 'rgba(214,163,92,0.14)', ink: '#1A130A' };
  const [tab, setTab] = useStateShell(start);

  let screen = null;
  if (tab === 'home') screen = <HomeScreen accent={accent} empty={empty} goto={setTab} />;
  else if (tab === 'records') screen = <RecordsScreen accent={accent} empty={empty} />;
  else if (tab === 'pods') screen = <PodsScreen accent={accent} />;
  else screen = <ProfileScreen accent={accent} />;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 84 }}>{screen}</div>

      {/* tab bar */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: 84,
        background: 'rgba(16,22,34,0.86)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
        borderTop: `0.5px solid ${c.hairline}`,
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-around',
        paddingTop: 11,
      }}>
        {TABS.map(t => {
          const on = tab === t.key;
          const col = on ? ac.main : c.textTertiary;
          return (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              flex: 1, border: 'none', background: 'transparent', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, padding: 0,
            }}>
              <TabIcon name={t.icon} active={on} color={col} />
              <span style={{ fontFamily: window.NL.jp, fontSize: 11, color: col, letterSpacing: 0.3 }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

window.AppShell = AppShell;
