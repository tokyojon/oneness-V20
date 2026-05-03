the h# Oneness Kingdom - Website Rebuild Prompts
This document contains structural expectations, text content, and links/routing logic for rebuilding each page.

---

## 1. Landing Page (`LandingPage.tsx`)

### Rebuild Prompt (General)
**Objective**: Recreate the Landing Page for the Oneness Kingdom platform to introduce users to the core values (love, peace, harmony, and contribution) and to drive account registration.

**Content & Key Text**:
- "ワンネス　キングダムへようこそ" (Welcome to Oneness Kingdom)
- "愛と調和に基づく新しい時代のメタソーシャルプラットフォーム。" (A meta-social platform for a new era based on love and harmony.)
- "Oneness Kingdomは、ユニークな特徴と核となる価値観に基づいて構築されています。"
- "ソウル・アーキタイプ" (Soul Archetypes explanation) - Explaining the 8 different soul types.
- "簡単3つのステップで、Oneness Kingdomのメンバーになりましょう。" (Become a member in 3 simple steps).
- "私たちの共同創造に参加する。"
- Call to Actions: "今すぐ登録" (Register Now), "コミュニティに参加" (Join Community), "詳しく見る" (Learn More).

**Links/Routing**:
- To Auth: `<Link to="/auth">` / `navigate('/auth')`
- To Learn More: `<Link to="/learn-more">` / `navigate('/learn-more')`

---

## 2. Authentication View (`AuthView.tsx`)

### Rebuild Prompt (General)
**Objective**: Recreate the Authentication page handling login, sign-up, and password recovery.

**Content & Key Text**:
- "ログイン" (Login) / "アカウント登録" (Sign Up)
- "メールアドレス" (Email Address)
- "パスワード" (Password)
- "お名前" (Full Name - only on sign up)
- "私は18歳以上であり、利用規約に同意します" (I am over 18 and agree to Terms of Service)
- "トップページへ戻る" (Return to Top)
- "読み込み中..." (Loading...)

**Links/Routing**:
- Return to landing page `/`
- Upon successful authentication, route to `/dashboard` (or `/onboarding` if first time).

---

## 3. Onboarding View (`OnboardingView.tsx`)

### Rebuild Prompt (General)
**Objective**: Guide new users through a spiritual/personality assessment to determine their "Soul Archetype" before entering the kingdom.

**Content & Key Text**:
- Determine Archetype choices based on personality traits (e.g., "実体" - real identity, vs "匿名" - anonymous presence).
- "あなたのキャラクターが誕生しました" (Your character is born)
- "肖像画を制作しています..." (Generating your portrait...)
- "その他、あなたが思う性格" (Other aspects of your personality)
- "入国する" (Enter the Kingdom)
- "戻る" (Go Back)

**Links/Routing**:
- Form progression logic leading to saving the user's Soul Archetype.
- Finally routes to `/dashboard` via `navigate('/dashboard')`.

---

## 4. Dashboard (`Dashboard.tsx`)

### Rebuild Prompt (General)
**Objective**: Serve as the home base and overview for the user's kingdom activities.

**Content & Key Text**:
- "現在の称号 (Role)"
- "コミュニティでの役割" (Role in community)
- "貢献ポイント" (Contribution Points)
- "最近のコメント" / "過去のすべてのやり取り" (Recent comments / View all interactions)
- "キングダムの理念、WNPの仕組み、あるいは調和について何でもお尋ねください。" (Ask the AI anything about Kingdom philosophy or WNP mechanics.)
- "最近のマーケットプレイス" (Recent Marketplace Listings)
- "活動件数 (Transactions)"
- "友達を招待する (Refer a Friend)"
- "キングダムの書物を読み込んでいます..." (Loading Kingdom texts...)

**Links/Routing**:
- To Profile: `navigate('/profile')`
- Links to recent Marketplace items.

---

## 5. Family / Connections View (`FamilyView.tsx`)

### Rebuild Prompt (General)
**Objective**: Allow users to connect with harmoniously matched individuals based on their Soul Archetype algorithm.

**Content & Key Text**:
- "You must identify your soul archetype before you can find matches. Visit the System page to take the assessment." (If incomplete)
- User matching interface displaying names, Soul Archetypes, and bios.
- Buttons for connection requests.

**Links/Routing**:
- If missing archetype, link to System: `navigate('/system')`
- Profile deep-links for family members.

---

## 6. Community / Hub View (`CommunityView.tsx`)

### Rebuild Prompt (General)
**Objective**: Manage large scale community interactions, upcoming events, town halls, and AI governance transparency.

**Content & Key Text**:
- "カテゴリー" (Categories)
- "タウンホール" (Town Hall)
- "今後のイベント" (Upcoming Events)
- "カレンダーをすべて見る" (View full calendar)
- "カバー画像を変更" / "説明文を編集" (Change cover / Edit description)
- "AI 監査 & 管理者レビュー" (AI Audit & Admin Review)
- "モバイルアプリ版、近日公開予定" (Mobile app coming soon update)

**Links/Routing**:
- Event details, category filtering.

---

## 7. Fifth Dimension (AR/Game) (`FifthDimension.tsx`)

### Rebuild Prompt (General)
**Objective**: Provide an interactive, possibly AR or gamified "5D" spiritual progression interface.

**Content & Key Text**:
- Interactive canvas/game text elements.
- "Reset Game" and progress interaction prompts.

**Links/Routing**:
- `<button onClick={(e) => { e.stopPropagation(); resetGame(); }}>`
- Return to Dashboard.

---

## 8. Marketplace (`Marketplace.tsx`)

### Rebuild Prompt (General)
**Objective**: A hub for members to trade, buy, or sell goods/services using WNP (Wealth Network Points) or fiat.

**Content & Key Text**:
- "マーケットプレイス" (Marketplace)
- "スキルやモノを共有し、恵みの経済を体験しましょう。" (Share skills/goods and experience a blessing economy.)
- "探す" (Search/Find)
- "提供する" (Offer/List)

**Links/Routing**:
- Listing details routing, Create new listing.

---

## 9. Wallet (`Wallet.tsx`)

### Rebuild Prompt (General)
**Objective**: Manage user balances (WNP), view transaction histories, and interface with Stripe for buying/selling WNP.

**Content & Key Text**:
- "Wallet & Trade"
- "Current Balance (WNP)"
- "Buy WNP" / "Sell / Trade"
- "Transaction Fee (5%)" / "Total Cost" / "Total Receive"
- "All Transactions" / "Earned" / "Spent"
- "Currency" (JPY, JPYC, TEC)

**Links/Routing**:
- Redirection to Stripe Checkout via `window.location.href = session.url`
- Callbacks based on `?success=true` or `?canceled=true` query parameters.

---

## 10. Oneness System / Governance (`OnenessSystem.tsx`)

### Rebuild Prompt (General)
**Objective**: Explain the underlying Honor Point (HP) and Wealth Network Point (WNP) mechanics, and offer a Town Hall "Judgment Tower" for dispute resolutions.

**Content & Key Text**:
- "システム概要" (System Overview)
- "審判の塔 (Judgment Tower)"
- "名誉ポイント (HP)" / "ガイドライン・名誉制度" (Honor Points / Guidelines)
- "待機中のレビュー案件" (Pending review cases) - AI assisted reviews.
- "エコシステムの調和が保たれました" (Ecosystem harmony preserved)
- "あなたの魂の共鳴タイプを理解し" (Understand your soul resonance type)
- "ボーナスを請求する" (Claim weekly WNP bonus)

**Links/Routing**:
- Accept/Reject review buttons.
- Claim bonus function trigger.

---

## 11. Settings (`Settings.tsx`)

### Rebuild Prompt (General)
**Objective**: Allow users to configure presence, algorithm optimization, privacy mode, and account deletion.

**Content & Key Text**:
- "最適化 & 休息 (Optimization)" / "エネルギーパターン分析" (Energy Pattern Analysis)
- "プロフィール写真" / "画像をアップロード"
- "ホームサンクチュアリ (自宅モード)" (Home Sanctuary mode - hide location).
- "疑似匿名性 (Pseudo-anonymity)"
- "自己紹介 (実体)" (Real identity intro)
- "月次チェックイン (サーベイを開始)"
- "アカウント削除" (Delete Account)

**Links/Routing**:
- Toggle switches that update global user state / context.

---

## 12. Profile View (`ProfileView.tsx`)

### Rebuild Prompt (General)
**Objective**: Display the user’s real and pseudo-identities, skills, contributions, and family ties.

**Content & Key Text**:
- "ペルソナ・アバター" (Persona Avatar) vs "実体 (Real Identity)"
- "プロフィール公開設定 (Anonymity Slider)"
- "自動生成スキル (Auto-Skills)" / "自己紹介 (Real Bio)"
- "貢献ログ" (Contribution Log)
- "総コメント数"
- "編集する" (Edit) / "キャンセル" (Cancel)
- Example text: "週末の低山ハイクのガイドを提供可能"

**Links/Routing**:
- Profile ID matching (params checking for `profile/:id`).
- Editing states toggles.

---

## 13. Tasks View (`TasksView.tsx`)

### Rebuild Prompt (General)
**Objective**: Day-to-day rhythmic task tracking and AI-driven life scheduling to maintain optimal energy levels.

**Content & Key Text**:
- "タスク管理" (Task Management)
- "AIタスク提案" (AI Task Suggestions)
- "エネルギーリズム設定" (Energy Rhythm settings)
- "あなたの一日のエネルギーの流れを可視化します。" (Visualize your daily energy flow.)
- "期限が近い順" / "作成日順" (Sorting: Soonest / Created date)
- "設定・AI更新" (Settings / AI Refresh)

**Links/Routing**:
- Drag and drop functionality or timeline scheduling for tasks.
- Calls to the Gemini/AI service for task proposition (`geminiService.ts`).

---
