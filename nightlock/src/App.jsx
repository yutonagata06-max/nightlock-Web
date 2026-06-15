import { useState } from 'react';
import { theme as t } from './theme.js';
import Onboarding from './screens/Onboarding.jsx';
import CheckinA from './screens/CheckinA.jsx';
import MorningRecap from './screens/MorningRecap.jsx';
import ComebackFlow from './screens/ComebackFlow.jsx';
import AppShell from './screens/AppShell.jsx';

function DynamicIsland() {
  return (
    <div style={{
      position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
      width: 120, height: 34, borderRadius: 20,
      background: '#000',
      zIndex: 100,
    }} />
  );
}

function HomeIndicator({ ac }) {
  return (
    <div style={{
      position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
      width: 128, height: 5, borderRadius: 99,
      background: ac.main + '66',
      zIndex: 100,
    }} />
  );
}

function NightSkin({ children, dawn = false }) {
  return (
    <div className={dawn ? 'nl-skin nl-skin-dawn' : 'nl-skin'}>
      <div style={{ position: 'absolute', inset: 0 }}>{children}</div>
    </div>
  );
}

function PhoneFrame({ children, ac }) {
  return (
    <div style={{
      width: 402, height: 874,
      borderRadius: 50,
      background: '#0A0D14',
      boxShadow: '0 0 0 2px #1A1F2E, 0 0 0 4px #0D1018, 0 40px 80px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.5)',
      position: 'relative',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <DynamicIsland />
      {children}
      <HomeIndicator ac={ac} />
    </div>
  );
}

function PillBtn({ label, active, onClick, ac }) {
  const c = t.color;
  return (
    <button onClick={onClick} style={{
      padding: '5px 14px', borderRadius: 99, border: 'none', cursor: 'pointer',
      background: active ? ac.main : c.bgElevated,
      color: active ? ac.ink : c.textSecondary,
      fontSize: 12, fontFamily: t.latin, fontWeight: active ? 600 : 400,
      transition: 'all 0.2s',
    }}>{label}</button>
  );
}

export default function App() {
  const [accent, setAccent] = useState('amber');
  const [checkinState, setCheckinState] = useState('comeback');
  const [route, setRoute] = useState('onboarding');
  const [empty, setEmpty] = useState(false);

  const ac = t.accents[accent] || t.accents.amber;
  const c = t.color;

  const goto = (dest) => setRoute(dest);

  const renderRoute = () => {
    switch (route) {
      case 'onboarding':
        return <Onboarding accent={accent} onComplete={() => setRoute('checkin')} />;
      case 'app':
        return (
          <AppShell
            accent={accent}
            empty={empty}
            start="home"
            goto={goto}
          />
        );
      case 'checkin':
        return (
          <CheckinA
            accent={accent}
            state={checkinState}
            onDone={() => setRoute('app')}
          />
        );
      case 'morning':
        return <MorningRecap accent={accent} />;
      case 'comeback':
        return <ComebackFlow accent={accent} />;
      default:
        return <AppShell accent={accent} empty={empty} goto={goto} />;
    }
  };

  const isDawn = route === 'morning';

  return (
    <div style={{
      minHeight: '100vh', width: '100%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#070A10',
      gap: 28,
      padding: '20px 0 20px',
    }}>
      <PhoneFrame ac={ac}>
        <NightSkin dawn={isDawn}>
          {renderRoute()}
        </NightSkin>
      </PhoneFrame>

      <div style={{
        display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, color: c.textTertiary, fontFamily: t.latin, width: 40, textAlign: 'right' }}>差し色</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {['amber', 'green', 'navy'].map(a => (
              <PillBtn key={a} label={a} active={accent === a} onClick={() => setAccent(a)} ac={ac} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, color: c.textTertiary, fontFamily: t.latin, width: 40, textAlign: 'right' }}>画面</span>
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { key: 'onboarding', label: 'オンボード' },
              { key: 'checkin',    label: 'チェックイン' },
              { key: 'comeback',   label: 'カムバック' },
              { key: 'morning',    label: '朝' },
              { key: 'app',        label: 'アプリ' },
            ].map(r => (
              <PillBtn key={r.key} label={r.label} active={route === r.key} onClick={() => setRoute(r.key)} ac={ac} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, color: c.textTertiary, fontFamily: t.latin, width: 40, textAlign: 'right' }}>状態</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <PillBtn label="comeback" active={checkinState === 'comeback'} onClick={() => setCheckinState('comeback')} ac={ac} />
            <PillBtn label="streak" active={checkinState === 'streak'} onClick={() => setCheckinState('streak')} ac={ac} />
            <PillBtn label={empty ? 'empty ✓' : 'empty'} active={empty} onClick={() => setEmpty(e => !e)} ac={ac} />
          </div>
        </div>
      </div>
    </div>
  );
}
