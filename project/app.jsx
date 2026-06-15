// Mounts Variation A (primary) + morning recap, with B kept as reference.
// Tweaks: accent color + welcome/done state (comeback vs streak).
const { useState: useStateApp } = React;

const HEX_TO_ACCENT = { '#D6A35C': 'amber', '#7FA98C': 'green', '#8FA0CF': 'navy' };

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentHex": "#D6A35C",
  "state": "comeback"
}/*EDITMODE-END*/;

function NavyDevice({ children, skin = 'night', accent }) {
  return (
    <IOSDevice dark width={402} height={874}>
      <div className={skin === 'dawn' ? 'nl-skin nl-skin-dawn' : 'nl-skin'} data-accent={accent}>
        <div style={{ position: 'absolute', inset: 0 }}>{children}</div>
      </div>
    </IOSDevice>
  );
}

function Root() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const accent = HEX_TO_ACCENT[String(t.accentHex || '').toUpperCase()] || 'amber';

  return (
    <React.Fragment>
      <DesignCanvas>
        <DCSection id="app" title="アプリ本体" subtitle="下部タブで行き来できます · ホーム / 記録 / pod / 自分">
          <DCArtboard id="app-home" label="アプリ（タブで全画面を行き来できます）" width={402} height={874}>
            <NavyDevice accent={accent}><AppShell accent={accent} start="home" /></NavyDevice>
          </DCArtboard>
          <DCArtboard id="app-records" label="記録（カレンダー / 傾向 をタブ上部で切替）" width={402} height={874}>
            <NavyDevice accent={accent}><AppShell accent={accent} start="records" /></NavyDevice>
          </DCArtboard>
          <DCArtboard id="app-empty" label="空状態 · 初日（まだ記録がない夜）" width={402} height={874}>
            <NavyDevice accent={accent}><AppShell accent={accent} start="home" empty /></NavyDevice>
          </DCArtboard>
        </DCSection>
        <DCSection id="onboarding" title="オンボーディング" subtitle="はじめての体験 · 歓迎 → 価値観 → pod参加 → 初回設定">
          <DCArtboard id="onb" label="フルオンボーディング（戻る/進むで全ステップ）" width={402} height={874}>
            <NavyDevice accent={accent}><Onboarding accent={accent} /></NavyDevice>
          </DCArtboard>
        </DCSection>
        <DCSection id="checkin" title="Nightly Check-in" subtitle="夜の中核体験 · 紺色ベース · Variation A">
          <DCArtboard id="a-night" label="A · 夜を閉じる（一問一答 / 中核フロー）" width={402} height={874}>
            <NavyDevice accent={accent}><CheckinA accent={accent} state={t.state} /></NavyDevice>
          </DCArtboard>
          <DCArtboard id="a-morning" label="A · 翌朝のふりかえり（morning recap）" width={402} height={874}>
            <NavyDevice skin="dawn" accent={accent}><MorningRecap accent={accent} /></NavyDevice>
          </DCArtboard>
        </DCSection>
        <DCSection id="reminders" title="就寝リマインダー" subtitle="宣言した時刻に届く、やさしい通知のトーン見本（3個）＋設定">
          <DCArtboard id="lock-invite" label="ロック画面 · やさしく誘う" width={402} height={874}>
            <NavyDevice accent={accent}><LockScreen accent={accent} toneKey="invite" /></NavyDevice>
          </DCArtboard>
          <DCArtboard id="lock-company" label="ロック画面 · 実況に寄り添う" width={402} height={874}>
            <NavyDevice accent={accent}><LockScreen accent={accent} toneKey="company" /></NavyDevice>
          </DCArtboard>
          <DCArtboard id="lock-soft" label="ロック画面 · そっと存在を思い出す" width={402} height={874}>
            <NavyDevice accent={accent}><LockScreen accent={accent} toneKey="soft" /></NavyDevice>
          </DCArtboard>
          <DCArtboard id="remind-settings" label="アプリ内 · リマインダー設定プレビュー" width={402} height={874}>
            <NavyDevice accent={accent}><ReminderSettings accent={accent} /></NavyDevice>
          </DCArtboard>
        </DCSection>
        <DCSection id="comeback" title="comeback フロー" subtitle="欠けた夜のリマインダー → タップ → そのままチェックインへ（クリックで遷移します）">
          <DCArtboard id="comeback-flow" label="comeback · 通知タップ → チェックイン（動きます）" width={402} height={874}>
            <NavyDevice accent={accent}><ComebackFlow accent={accent} /></NavyDevice>
          </DCArtboard>
        </DCSection>
        <DCSection id="pod" title="pod の中" subtitle="「しずく」の今夜 · 評価でも競争でもない、ただ同じ夜にいる場所">
          <DCArtboard id="pod-tonight" label="pod ビュー · 今夜（そっと手を振れます）" width={402} height={874}>
            <NavyDevice accent={accent}><PodView accent={accent} /></NavyDevice>
          </DCArtboard>
        </DCSection>
        <DCSection id="ref" title="参考" subtitle="B案 · 戻ってこれる場所（1枚 / pod の存在感）">
          <DCArtboard id="b" label="B · 参考（pod の存在感）" width={402} height={874}>
            <NavyDevice accent={accent}><CheckinB /></NavyDevice>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel>
        <TweakSection label="アクセント" />
        <TweakColor label="差し色" value={t.accentHex}
                    options={['#D6A35C', '#7FA98C', '#8FA0CF']}
                    onChange={(v) => setTweak('accentHex', v)} />
        <TweakSection label="状態" />
        <TweakRadio label="ウェルカム / 完了" value={t.state}
                    options={[{ value: 'comeback', label: '欠けた夜から' }, { value: 'streak', label: 'つづけている' }]}
                    onChange={(v) => setTweak('state', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root />);
