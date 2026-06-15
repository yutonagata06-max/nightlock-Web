import { useState } from 'react';
import { theme as t } from '../theme.js';
import HomeScreen from './HomeScreen.jsx';
import RecordsScreen from './RecordsScreen.jsx';
import PodsScreen from './PodsScreen.jsx';
import ProfileScreen from './ProfileScreen.jsx';

const TABS = [
  {
    key: 'home', label: 'ホーム',
    icon: (active, ac) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? ac.main : t.color.textTertiary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
        <path d="M9 21V12h6v9"/>
      </svg>
    ),
  },
  {
    key: 'records', label: '記録',
    icon: (active, ac) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? ac.main : t.color.textTertiary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <path d="M16 2v4M8 2v4M3 10h18"/>
        <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>
      </svg>
    ),
  },
  {
    key: 'pods', label: 'pod',
    icon: (active, ac) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? ac.main : t.color.textTertiary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="7" r="3"/>
        <circle cx="16" cy="9" r="2.5"/>
        <path d="M2 20c0-3.314 3.134-6 7-6s7 2.686 7 6"/>
        <path d="M16 14c2.21 0 4 1.567 4 3.5"/>
      </svg>
    ),
  },
  {
    key: 'profile', label: 'プロフィール',
    icon: (active, ac) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? ac.main : t.color.textTertiary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4"/>
        <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7"/>
      </svg>
    ),
  },
];

const SHELL_TABS = new Set(['home', 'records', 'pods', 'profile']);

export default function AppShell({ accent = 'amber', empty = false, start = 'home', goto }) {
  const ac = t.accents[accent] || t.accents.amber;
  const c = t.color;
  const [tab, setTab] = useState(start);

  const nav = (dest) => {
    if (SHELL_TABS.has(dest)) setTab(dest);
    else goto?.(dest);
  };

  const renderScreen = () => {
    switch (tab) {
      case 'home':    return <HomeScreen accent={accent} empty={empty} goto={nav} />;
      case 'records': return <RecordsScreen accent={accent} empty={empty} />;
      case 'pods':    return <PodsScreen accent={accent} />;
      case 'profile': return <ProfileScreen accent={accent} />;
      default:        return <HomeScreen accent={accent} empty={empty} goto={nav} />;
    }
  };

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {renderScreen()}
      </div>

      <div style={{
        display: 'flex',
        background: c.bgSurface,
        borderTop: `1px solid ${c.hairline}`,
        paddingBottom: 8,
        paddingTop: 4,
        position: 'relative', zIndex: 10,
      }}>
        {TABS.map(tb => {
          const active = tab === tb.key;
          return (
            <button key={tb.key} onClick={() => setTab(tb.key)} style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 3, padding: '8px 0',
              background: 'transparent', border: 'none', cursor: 'pointer',
            }}>
              {tb.icon(active, ac)}
              <span style={{
                fontSize: 10, fontFamily: t.jp,
                color: active ? ac.main : c.textTertiary,
                transition: 'color 0.2s',
              }}>{tb.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
