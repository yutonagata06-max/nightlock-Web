# Handoff: NightLock — 夜の儀式アプリ（紺色ベース）

## Overview
NightLock is a calm, night-time companion app. Its philosophy: **showing up matters more than streaks.** Users do a short "Nightly Check-in" before sleep, gently reflect, and feel the quiet presence of a small group ("pod") going through the same nights. There is **no streak pressure, no ranking, no public performance** — the emotional promise is "you can always come back, even after a missed or sleepless night."

Core emotional targets for every screen:
- 安心して眠りにつける（feel safe enough to fall asleep）
- 失敗した夜・眠れない夜も、気軽に仲間の元へ戻れる（return easily after a bad night）
- 管理されている感じを出さない・強制しない（never feels like surveillance or coercion）

---

## About the Design Files
The files in `src/` and the root `NightLock Nightly Check-in.html` are **design references created in HTML/React (via in-browser Babel)** — prototypes showing the intended look and behavior. **They are not production code to copy directly.**

The task is to **recreate these designs in the target codebase's environment** using its established patterns and libraries. The likely target is **React Native / Expo** (a native mobile app), so:
- The JSX here uses inline-style objects (web CSS). Translate to RN `StyleSheet` / your styling system. Most properties map 1:1; a few notes are in **Porting Notes** below.
- SVG icons → use `react-native-svg` or your icon set.
- `position:absolute; inset:0` containers → RN `StyleSheet.absoluteFill` or flex.
- `overflow:auto` scroll regions → `ScrollView`.
- backdrop blur (tab bar, notifications) → `expo-blur` `BlurView` or `@react-native-community/blur`.

If no environment exists yet, React Native + Expo is the recommended choice for this product.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, copy, and interactions are intended as shown. Recreate pixel-faithfully using the codebase's libraries. The Japanese UI copy is final and tone-critical — **do not paraphrase it**; the wording carries the product's emotional design.

---

## Design Tokens
All tokens live in `src/theme.js` (`window.NL`). Reproduce them as your app's theme constants.

### Colors
| Token | Hex | Use |
|---|---|---|
| `bgBase` | `#0E1420` | Screen background (deep navy) |
| `bgSurface` | `#161E2C` | Cards / sheets |
| `bgElevated` | `#1E2838` | Inputs, segmented control track, modals |
| `accentNavy` | `#27374D` | Selected underlay (muted navy) |
| `hairline` | `#26303F` | 1px dividers & borders (depth instead of shadow) |
| `textPrimary` | `#E9E6DE` | Primary text (warm off-white) |
| `textSecondary` | `#9CA6B5` | Supporting text |
| `textTertiary` | `#646E7E` | Placeholder / meta / disabled |
| `amber` | `#D6A35C` | Primary CTA / active (default accent) |
| `amberSoft` | `rgba(214,163,92,0.14)` | Active chip fill |
| `green` | `#7FA98C` | Affirmation ("you showed up"), online dots |
| `greenSoft` | `rgba(127,169,140,0.14)` | Affirmation card fill |
| `danger` | `#C08071` | Destructive only (desaturated terracotta) |

**Accent is themeable.** Three accent options, each with a dark "ink" used for text on the accent fill:
| Accent | main | soft | ink (text on accent) |
|---|---|---|---|
| `amber` (default) | `#D6A35C` | `rgba(214,163,92,0.14)` | `#1A130A` |
| `green` | `#7FA98C` | `rgba(127,169,140,0.14)` | `#0E1611` |
| `navy` | `#8FA0CF` | `rgba(143,160,207,0.15)` | `#0C1020` |

### Mood palette (used in check-in, calendar, insights, pod)
| Key | Label (JP) | Hue |
|---|---|---|
| `calm` | 穏やか | `#7FA98C` |
| `foggy` | もやもや | `#8390A8` |
| `lonely` | さみしい | `#7E89C0` |
| `tired` | 疲れた | `#B89A6A` |
| `restless` | 高ぶってる / 高ぶり | `#C08071` |

### Typography
- **Japanese:** `Noto Sans JP`, weights 400 / 500. Headings 500, body 400.
- **Latin / numerals:** `Inter`, weights 400 / 500 / 600. Used for dates, times, counts, version strings.
- Type scale (px): `xl 28` · `lg 22` · `md 17` · `sm 15` · `xs 13`. Plus oversized display: lock-screen clock `78`, onboarding wordmark `30`, stat numbers `22–26`.
- Line-height: headings ~1.4–1.6, body ~1.7–1.8 (generous, calming).
- Letter-spacing: JP headings +0.5; Latin uppercase eyebrows +2.5–3 (with `text-transform: uppercase`).
- **Minimum body size 13px; never smaller.**

### Spacing & shape
- Spacing rhythm: multiples of ~4 (gaps 6/8/10/12/14, padding 16/18/20/22, screen padding 22–24, top padding ~58–64 for status bar clearance).
- Radius: `card 16` · `control 14` · `chip 12` · pills `99`.
- **No drop shadows.** Depth is built from surface contrast + 1px `hairline` borders only. The only "glow" is the radial ambient behind breathing elements.
- Hit targets ≥ 44px.

### Motion
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out, no bounce).
- Entrances: 420–600ms, **translate-only** (fade-from-opacity is avoided so content is always legible even mid-animation / in reduced-motion / on export). Honor `prefers-reduced-motion`.
- The "breathing" ambient glow loops 6s ease-in-out alternate (decorative only; safe to disable for reduced motion).
- **Note:** the prototype removed CSS color *transitions* on selectable controls (selections apply instantly) due to a canvas-scaling quirk in the preview tool. In a real app you may restore a ~200ms color transition on chip/button selection if desired.

### Backgrounds (the "night sky" skin)
- Screen base: radial gradient, lighter navy at top fading to `bgBase`:
  `radial-gradient(150% 65% at 50% -8%, #1B2840 0%, #131C2B 42%, #0E1420 72%)`
- Optional fine film grain over it at ~3.5% opacity, `mix-blend-mode: screen` (SVG fractalNoise turbulence). Subtle — barely perceptible.
- **Dawn variant** (morning recap only): add a faint warm horizon at the *bottom*:
  `radial-gradient(120% 55% at 50% 108%, #2A2A30 0%, #1A2030 38%, #0E1420 70%)` layered under the base gradient.

---

## Screens / Views

The prototype is organized on a design canvas into sections. Each phone frame is **402 × 874** (iPhone-class). Below, each screen lists purpose, layout, components, and exact copy. Source file noted per screen.

### 1. Onboarding — `src/onboarding.jsx`
First-run flow. A back chevron + dot progress (4 dots) header on inner steps. Single primary button pinned to bottom.

**Steps (state `step`: -1 welcome → 0..3 → ≥4 ready):**
- **Welcome (-1):** Centered app mark (84×84 rounded-24 tile, navy gradient, crescent SVG in accent), wordmark "NightLock" (30px), subhead "眠れない夜も、失敗した夜も、／そっと戻ってこられる場所。" Primary: **はじめる**. Caption: "アカウントは後でも作れます".
- **Values (0):** Title "NightLock の約束". Three cards (title + body):
  1. "連続記録は、ありません。" / "streakを途切れさせる不安から自由に。大事なのは、戻ってこられること。"
  2. "見られて評価されません。" / "気持ちもひとことも、誰にも公開されない。あなたのための記録です。"
  3. "仲間は、静かにそばに。" / "同じ夜を過ごす数人がいる。声をかけ合わなくても、存在が支えになる。"
  Primary: **わかった**.
- **Pod join (1):** Title "どんな夜を、過ごしたい?" Sub "近い願いの人たちと、小さなpodに入ります。あとで変えられます。" Four selectable theme cards (label / sub / member count). Selecting fills card with accent-soft + accent border. Primary becomes **「<podName>」に入る** (disabled until selected, label "ひとつ選んでください"). Theme→pod name map: 夜更かしを減らしたい→みなも, 考えすぎて眠れない→しずく, スマホを置いて眠りたい→よあけ, 朝型に戻したい→あさぎ.
- **First setup (2):** Title "今夜は、いつ眠りたい?" Sub "約束ではなく、やさしい意図として。守れなくて大丈夫。" Bedtime chips: 今すぐ / 23:30 / 24:00 / 0:30 / 決めない. Below, a "そっとリマインド" toggle row (on by default; helper text changes with state). Primary: **これではじめる** (disabled until a time picked).
- **Match reveal (3):** Title "仲間が見つかった。" Body references pod name + member count. Card shows 6 member avatars + note "名前も顔も、出さなくていい。ここでは「来た / 来ない」だけが、そっと共有されます。" Primary: **輪に加わる**.
- **Ready (≥4):** Overlapping avatars (4 pod + "私" in accent), "「<podName>」へようこそ。", body "今夜から、いつでも来ていい。／来られない夜があっても、ここは消えない。" Primary: **今夜のチェックインへ** (loops back to welcome in the prototype).

### 2. Nightly Check-in (core) — `src/checkin-a.jsx`
The central ritual: **one question per full screen**, calm and sequential. Header = back chevron + 5-seg progress bar (active seg widens to 18px in accent). Primary button bottom + ghost "スキップする".

Props: `accent`, `state` ('comeback' | 'streak').

- **Welcome (-1):** Breathing glow (96px radial in accent + thin ring). Eyebrow "Sun · 6/1 · 23:14" (Inter, uppercase, tertiary). Heading "今夜を、／そっと閉じましょう。" Subcopy depends on `state`:
  - comeback: "昨夜は来られなかったね。／大丈夫、また今夜から始められる。"
  - streak: "5 夜つづけて、／あなたはここに戻ってきている。" (the number in accent)
  Primary **チェックインを始める**; caption "30秒ほど · いつでも閉じられます".
- **Step 0 — mood:** "今、どんな気持ち?" / "ひとつ選ぶだけ。正解はありません。" Five full-width rows, each a colored dot + label. Selected row: `accentNavy` bg + mood-hue border. *Required to advance.*
- **Step 1 — trigger:** "眠りを遠ざけているのは?" / "思いあたるものを、いくつでも。" Multi-select chips: SNS / 動画 / 仕事・課題 / 人のこと / 考えごと / なんとなく. (Optional.)
- **Step 2 — screen feel:** "今日の画面時間は、／体感でどうだった?" / "計測値ではなく、あなたの感覚で。" Three stacked options: 短かった / ふつう / 長かった. *Required.*
- **Step 3 — bedtime:** "今夜は、いつ眠る?" / "宣言ではなく、やさしい意図として。" Chips: 今すぐ / 23:30 / 24:00 / 0:30 / 決めない. (Optional.)
- **Step 4 — reflection:** "ひとこと、置いていく?" / "誰にも見せません。書かなくてもいい。" Textarea, placeholder "今日の自分へ、ひとこと…". Primary label here is **今夜を閉じる**.
- **Done (≥5):** Green breathing glow, "今夜も、／来てくれてありがとう。" Affirmation badge (green dot + "戻ってきた証 · N 夜"; N=1 for comeback, 5 for streak). Closing line varies by state. Primary **画面を閉じて、おやすみ** (loops to welcome).

### 3. Morning Recap — `src/morning-recap.jsx`
Next-morning read-back. **Dawn skin.** Minimal input (read, don't task).
- Eyebrow "Mon · 6/2 · 7:24", heading "おはよう。", sub "昨夜のあなたが、ここに残していったもの。"
- Read-back card: rows きもち (さみしい + hue dot) / ねむり (24:00 に眠るつもりだった) / ひとこと ("「眠れなくても、ここに来られたからよし。」").
- "今朝の体は、どう?" → three chips すっきり / ふつう / まだ重い.
- Primary **今日をはじめる** → done screen: dawn glow, "いってらっしゃい。", "夜はちゃんと、閉じられた。／今日のことは、今日でいい。"

### 4. Lock-screen Reminders (3 tones) — `src/notifications.jsx` (`LockScreen`)
iOS-style lock screen tone samples. Layout: large clock (date 15px + time 78px Inter), then a tone tag pill, then a frosted notification card, then two circular bottom affordances (flashlight + camera-slot replaced by app mark).

Notification card: `rgba(30,40,56,0.62)` + 20px backdrop blur, radius 22, hairline border `rgba(255,255,255,0.06)`. Header row: app mark (22px) + "NIGHTLOCK" (Inter uppercase) + time. Title (15px/500) + body (13.5px secondary).

Three tones (tag → title / body / clock time):
- **やさしく誘う** → "そろそろ、夜を閉じませんか?" / "宣言した 24:00 まであと30分。今夜のチェックインは1分で。" (23:30)
- **実況に寄り添う** → "眠れない夜も、ここにいていい。" / "今夜はみなもの仲間が4人、まだ起きてる。声をかけなくても、いるだけで。" (0:48)
- **そっと存在を思い出す** → "おかえり。今夜はどうだった?" / "昨夜は来られなかったね。大丈夫、また今夜から。開いても、閉じてもいい。" (23:10)

`LockScreen` takes an optional `onOpen` — when provided, the card + app mark become tappable and show a "通知をタップして開く" hint (used by the comeback flow).

### 5. Reminder Settings (in-app) — `src/notifications.jsx` (`ReminderSettings`)
- Eyebrow "SETTINGS", title "夜のリマインダー", sub "急かすためではなく、戻る場所を思い出すために。いつでも切れます。"
- Toggle card (on/off; helper text changes). When off, time + tone cards dim to 0.4 opacity and disable.
- Time card "届く時間": chips 今すぐ / 23:30 / 24:00 / 0:30 / 決めない.
- Tone card "言葉のトーン" / "その日の自分に合う言葉を選べます": three selectable rows showing each tone's tag + title.

### 6. Comeback Flow (clickable stitch) — `src/comeback-flow.jsx`
Demonstrates the missed-night journey as one tappable sequence. `phase`: 'lock' → 'checkin'.
- Renders `LockScreen` (tone "soft") with `onOpen` → switches to `CheckinA` in `state="comeback"`.
- Check-in mounts with a subtle ↺ restart button (top-right, 34px, hairline border) that returns to the lock screen.
- This is a composition of existing screens, not new UI — replicate as navigation: tapping the notification deep-links into the check-in pre-set to comeback copy.

### 7. App Shell + Tab Bar — `src/app-shell.jsx`
The main app once onboarded. Bottom tab bar, 84px tall, `rgba(16,22,34,0.86)` + 24px backdrop blur, top hairline. Four tabs (icon + 11px label), active = accent, inactive = `textTertiary`:
**ホーム (home)** · **記録 (records)** · **pod (pods)** · **自分 (profile)**. Icons are line SVGs (crescent / calendar / two-people / person); home icon fills with accent at 16% opacity when active. Screens render in the area above the bar (`bottom: 84`). Props: `accent`, `empty` (first-day), `start` (initial tab).

### 8. Home / 今夜 — `src/home.jsx`
Landing hub (scrollable).
- Eyebrow "Mon · 6/15 · 23:14", heading "こんばんは。／今夜も、そっと閉じよう。"
- **Tonight card:** if not checked in → title "今夜のチェックイン" + "まだ今夜は来ていないね。30秒、置いていきませんか。" + button **チェックインを始める**. After tap → green check + "今夜は、来られた。" + "おやすみの準備ができたら、画面を閉じて。"
- **Two stat tiles:** 戻ってきた証 (present-night count, green, " 夜", "今月") · 最近の気持ち (top mood dot+label, "がいちばん多い").
- **"この1週間" card:** header + "記録を見る →" (navigates to records). Row of 7 day dots: present = mood hue, missed = dashed hairline ring; day number below.
- **Pod glance (button → pods):** 3 overlapping avatars + "pod「しずく」" + "今夜 4 人がもう来ている" + chevron.

**Empty / first-day variant** (`empty` true): centered breathing glow, "最初の夜を、／そっと始めよう。" (keep on two lines, don't let it wrap further), body "まだ記録はありません。今夜のチェックインが、最初のひとつになります。うまくいかなくても大丈夫。", primary **今夜をチェックイン**, caption "pod「しずく」の仲間が、静かに待っています".

### 9. 記録 / Records — `src/records.jsx`
Top segmented control (カレンダー / 傾向), pinned title "夜の記録". Data-richer than other screens by design, but still calm.
- **カレンダー:** month label "2026年 6月". 7-col grid, weekday header 月..日 (Monday-start; June 1 2026 = Monday, offset 0). Each present day = mood-hue tinted cell (`hue + '26'` alpha) with day number + mood dot; missed = hairline dot; future (>15) = faint, no border. Tapping a present day selects it (accent border) and shows a **night detail card** below: "6月N日 · <mood>", 画面時間 + 就寝の意図, and the note in 「」 if any. Mood legend row beneath the grid. Hint when nothing selected.
- **傾向 / Insights:** summary band of 3 tiles (来た夜 `present/total` green · 意図を守れた `keptRate%` accent · 多い気持ち topMood). "気持ちのうつろい" card = horizontal mini-bars per mood (sorted desc, bar in mood hue, "N 夜" right-aligned, nowrap). "画面時間の体感" card (sub "計測値ではなく、あなたの感覚の記録") = bars for 短かった/ふつう/長かった. Closing affirmation card (green-soft): "欠けた夜もあったけれど、今月は N 回も戻ってこられた。連続じゃなくていい。その積み重ねが、ちゃんと残っています。"
- **Empty variant:** dashed placeholder tile + "まだ、記録はありません" + "今夜のチェックインから、最初の夜がここに残ります。"

### 10. pod — `src/pods.jsx`
- **Current pod card** (accent-tinted border): eyebrow "いま入っている pod", name (xl) + theme, "今夜 N 人が来ている · 全 M 人", 6 member avatars (present filled + green dot, away dashed ring), button **今夜の <name> を見る**.
- **Switch list:** "ほかの pod に移る" + "いつでも変えられます。合わないと感じたら、そっと移っていい。" Rows of other pods (name / theme · members) with a pill **移る** that swaps the current pod (state). Pods: しずく(考えすぎて眠れない,6) · みなも(夜更かしを減らしたい,6) · よあけ(スマホを置いて眠りたい,8) · あさぎ(朝型に戻したい,4).
- Footer: "pod は最大 8 人の小さな集まり。／名前も顔も、出さなくていい。"

### 11. pod view — `src/pod.jsx`
Full "tonight in this pod" screen (the destination of "今夜の…を見る"). Presence, not performance.
- Header "しずく" + "考えすぎて眠れない pod"; "今夜、N 人が来ている。あなたも、ここにいる。"
- **Presence ring:** all members (present filled + green dot / away dashed) + "私" in accent.
- **"今夜ここにいる人":** per-present-member row = avatar + mood dot/label + "<time> に来た" + a **そっと手を振る** pill (non-verbal). Tapping toggles to "振った" (accent). No message content is ever shown — only mood + arrival.
- **"まだ来ていない人":** dashed avatars + "そっとしておこう。来ない夜があってもいい。" (no nudge, no notify).
- Closing: "声をかけなくていい。／同じ夜にいることが、もう支え。"

### 12. 自分 / Profile — `src/profile.jsx`
- Identity card: 私 avatar (accent) + "あなた" + "pod「しずく」· 戻ってきた証 N 夜".
- Settings group 1 (grouped card, hairline dividers inset 58): アカウント (未設定) · 夜のリマインダー (24:00) · テーマ（差し色） (アンバー/グリーン/ネイビー).
- Theme swatch row (mirrors the accent Tweak) + note "※ 差し色はツールバーの Tweaks からも切り替えられます".
- Settings group 2: プライバシー (記録は非公開) · NightLock について.
- Destructive card: サインアウト (danger color).
- Footer: "NightLock · v0.4".

### Reference-only: Variation B — `src/checkin-b.jsx`
An alternate single-scroll check-in (all questions on one sheet with pod presence at top). Kept for reference; **Variation A (#2) is the chosen direction.** Not part of the shipping flow unless you want the single-sheet pattern.

---

## Interactions & Behavior
- **Navigation:** bottom tab bar swaps screens (ホーム/記録/pod/自分). Home's "記録を見る" and pod glance deep-link to those tabs. Onboarding and check-in are full-screen step flows with a back chevron + dot/segment progress; both loop on completion in the prototype (wire to real navigation: onboarding → app shell; check-in done → close/home).
- **Selection:** chips/rows toggle selected state = accent border + accent-soft (or `accentNavy` for mood rows) fill instantly. Multi-select for triggers; single-select elsewhere.
- **Required gating:** check-in advances only when mood (step 0) and screen-feel (step 2) are chosen; primary button disabled state = `bgSurface` bg + tertiary text. Onboarding pod-join and bedtime similarly gate.
- **Toggles:** pill switches (52×31, knob 25) — on = accent, off = `accentNavy`; dependent cards dim+disable when off.
- **Pod wave:** toggles 「そっと手を振る」↔「振った」. Purely local, non-verbal.
- **Comeback:** tapping the lock-screen notification opens the check-in in comeback state.
- **Entrances:** translate-only, 420–600ms, ease-out; gate on a screen-active flag and `prefers-reduced-motion`.

## State Management
Mostly local component state in the prototype:
- Onboarding: `step`, `pod`, `bedtime`, `remind`.
- Check-in: `step`, `ans { mood, triggers[], screen, bedtime, note }`.
- Home: `checked`. Records: `seg` ('cal'|'ins'), `picked` (day). Pods: `current` (pod key). Reminder settings: `on`, `when`, `tone`. Pod view: `waved {}`. Comeback: `phase`.
- App shell: `tab`, plus `accent`/`empty` from props.

For production, lift to your store/navigation: a **night record** `{ date, mood, triggers[], screenFeel, bedtimeIntention, note, present }`, a **user/pod membership**, **reminder settings** `{ enabled, time, tone }`, and **theme accent**. The calendar/insights are pure derivations over the night-record list (see `src/mock-data.jsx` for the exact shape + the computed stats: total, present, missed, keptRate, moodCounts, screenCounts, topMood).

## Assets
- **No raster assets.** All icons are inline line-SVGs (tab bar, settings rows, chevrons, wave). The app "mark" is a crescent SVG on a navy gradient tile — replace with the real app icon when available.
- Fonts: **Noto Sans JP** + **Inter** (Google Fonts in the prototype). Bundle equivalents in-app.
- The night-sky gradient + optional grain are CSS/SVG, not images.

## Porting Notes (web → React Native)
- `position:absolute; inset:0` → `StyleSheet.absoluteFill`. `overflow:auto` → `ScrollView`.
- `backdropFilter: blur` (tab bar, notification card) → `BlurView`. If unavailable, fall back to a solid `rgba(16,22,34,0.95)`.
- `aspectRatio:'1'` calendar cells → RN supports `aspectRatio`. `display:grid` → flex rows of 7 with `width: '13.5%'` or a flex-wrap grid.
- `textTransform`, `letterSpacing`, `lineHeight` all supported (note RN `lineHeight` is px, not unitless — multiply by font size).
- Hairline borders: use `StyleSheet.hairlineWidth` or 1px with the `hairline` color.
- Radial gradients → `expo-linear-gradient` doesn't do radial; use `react-native-svg` `RadialGradient` or a pre-rendered background.
- Keep all Japanese copy verbatim.

## Files
Design reference files in this bundle (`src/`):
- `theme.js` — design tokens (colors, accents, type, motion).
- `mock-data.jsx` — night-history data shape + derived stats (drives calendar/insights).
- `app-shell.jsx` — tab bar + screen router.
- `home.jsx`, `records.jsx`, `pods.jsx`, `pod.jsx`, `profile.jsx` — the four tabs + pod detail.
- `onboarding.jsx` — first-run flow.
- `checkin-a.jsx` — **core check-in (chosen)**; `checkin-b.jsx` — alternate (reference).
- `morning-recap.jsx` — next-morning read-back.
- `notifications.jsx` — lock-screen tones + reminder settings.
- `comeback-flow.jsx` — notification→check-in stitch.
- `app.jsx` — how everything is mounted on the design canvas (+ the accent/state Tweaks).

The single runnable prototype is `NightLock Nightly Check-in.html` (open in a browser). Toggle **Tweaks** in the toolbar to switch accent (amber/green/navy) and welcome/completion state (comeback/streak).
