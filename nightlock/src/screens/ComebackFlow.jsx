import { useState } from 'react';
import { theme as t } from '../theme.js';
import LockScreen from './LockScreen.jsx';
import CheckinA from './CheckinA.jsx';

export default function ComebackFlow({ accent = 'amber' }) {
  const c = t.color;
  const [phase, setPhase] = useState('lock');

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {phase === 'lock' ? (
        <div key="lock" style={{ position: 'absolute', inset: 0, animation: `nlFade 500ms ${t.ease} both` }}>
          <LockScreen accent={accent} toneKey="soft" onOpen={() => setPhase('checkin')} />
        </div>
      ) : (
        <div key="checkin" style={{ position: 'absolute', inset: 0, animation: `nlRise 460ms ${t.ease} both` }}>
          <CheckinA accent={accent} state="comeback" />
          <button onClick={() => setPhase('lock')} title="ロック画面に戻る" style={{
            position: 'absolute', top: 22, right: 18, width: 34, height: 34, borderRadius: 99,
            border: `1px solid ${c.hairline}`, background: 'rgba(14,20,32,0.6)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5, padding: 0,
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={c.textTertiary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
