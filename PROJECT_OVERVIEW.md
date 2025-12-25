# 異世界転生診断 - プロトタイプ

Next.js (App Router) + TypeScript で実装された異世界転生診断アプリケーションです。

## 実装済み機能

### 1. 画面構成
- `/` - ホーム（ランディングページ）
- `/quiz` - 診断（10問 + 生年月日入力）
- `/result/free` - 無料結果（シルエットカード）
- `/checkout` - 購入確認（モック決済）
- `/result/paid` - 有料結果（フルカード + 4つのアクションボタン）
- `/share/[id]` - シェアページ（OGP対応）
- `/mypage` - マイページ（購入済み結果一覧）

### 2. キャラクターカード
- **9:16比率**: スマホ保存・SNS投稿に最適
- **カード内容**: タイプ名、二つ名、一言説明、キャラクター画像
- **シルエット版**: 無料結果用（キャラ画像なし）
- **デザイン**: ダークテーマ + グラデーション + 統一感のある配色

### 3. 画像保存機能
- html-to-image を使用
- 1080x1920の高画質PNG保存
- ワンクリックでダウンロード

### 4. シェア機能
- **画像を保存**: PNG保存
- **LINEで送る**: モック実装（リンクコピー）
- **Xで共有**: Twitter Intent URL
- **リンクをコピー**: クリップボードコピー

### 5. OGP対応
- SVGベースのOG画像生成
- シェアページで適切なメタデータ設定
- Twitter Card対応

### 6. データ管理
- localStorage で購入状態管理
- 購入済み結果の永続化
- マイページで再アクセス可能

### 7. ナビゲーション
- **グローバルヘッダー**: 全ページ（シェアページ除く）に固定表示
- **ホーム・マイページリンク**: ヘッダーに常時アクセス可能
- **購入数バッジ**: マイページアイコンに購入済み件数を表示
- **リアルタイム更新**: 購入時に即座にバッジとボタンが更新

## 技術スタック

- **Framework**: Next.js 13.5.1 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Icons**: Lucide React
- **Image Export**: html-to-image
- **Notifications**: Sonner (Toast)

## プロジェクト構造

```
/lib
  - fixedTypes.ts         # キャラクタータイプマスタデータ（6タイプ）
  - diagnose.ts           # 診断ロジック + 質問データ
  - storage.ts            # localStorage抽象化
  - saveCard.ts           # 画像保存機能
  - share.ts              # シェア機能

/components
  - Header.tsx            # グローバルヘッダー（ホーム・マイページ）
  - ShareCard.tsx         # 9:16フルカード
  - SilhouetteCard.tsx    # シルエットカード
  - PrimaryButton.tsx     # 主要CTAボタン
  - SecondaryButton.tsx   # サブボタン
  - ProgressBar.tsx       # 診断進捗バー
  - Tabs.tsx              # タブコンポーネント

/app
  - page.tsx              # ホーム
  - layout.tsx            # ルートレイアウト
  /quiz
    - page.tsx            # 診断画面
  /result
    /free
      - page.tsx          # 無料結果
    /paid
      - page.tsx          # 有料結果
  /checkout
    - page.tsx            # 購入確認
  /share/[id]
    - layout.tsx          # OGPメタデータ
    - page.tsx            # シェアページ
  /mypage
    - page.tsx            # マイページ
  /api/og
    - route.tsx           # OG画像生成API

/public/mock
  - character-*.png       # モックキャラクター画像（SVG）
```

## 開発メモ

### 後で Vercel 移行する際の注意点

1. **データベース**: 現在は localStorage を使用していますが、本番環境では Supabase などのデータベースに切り替える必要があります。`/lib/storage.ts` を差し替えるだけで対応可能です。

2. **LIFF SDK**: LINE共有機能は現在モックです。本番では `@line/liff` を使用して実装してください。`/lib/share.ts` の `mockLineShare` 関数を差し替えます。

3. **決済処理**: `/app/checkout/page.tsx` の購入処理は現在モックです。Stripe や他の決済サービスに統合してください。

4. **環境変数**: 本番環境では以下の環境変数を設定してください:
   - `NEXT_PUBLIC_SITE_URL`: サイトのベースURL（OGP画像のため）
   - `NEXT_PUBLIC_LIFF_ID`: LINE LIFF ID（LINE連携の場合）
   - 決済サービスのAPIキーなど

5. **キャラクター画像**: `/public/mock/` 内のSVG画像を実際のキャラクターイラストに差し替えてください。

6. **タイプ拡張**: `/lib/fixedTypes.ts` に現在6タイプのみ実装されています。60タイプに拡張する際は、同じ形式でデータを追加してください。

### 動作確認方法

```bash
# 開発サーバー起動
npm run dev

# ビルド
npm run build

# 本番モード起動
npm run start
```

### ローカルでの確認手順

1. ホーム → 「無料で診断する」
2. 診断10問 + 生年月日入力
3. 無料結果ページ（シルエットカード）
4. 「キャラクターカードを解放する」
5. 購入確認 → 購入
6. 有料結果ページ（フルカード + 4ボタン）
7. 各シェア機能の動作確認
8. マイページで購入済み結果の確認

## デザインポリシー

- **配色**: ダークベース（slate-950/900）+ ファンタジーグラデーション
- **アクセント**: タイプ別カラー（6色）
- **余白**: 広めの余白で高級感を演出
- **角丸**: 24px以上の大きな角丸
- **フォント**: Inter（Next.js デフォルト）
- **アニメーション**: hover時の変化、transition-all
- **レスポンシブ**: スマホファーストだが、デスクトップでも見やすい

## TODO（将来の拡張）

- [ ] タイプを60種類に拡張
- [ ] Supabaseへのデータ移行
- [ ] 実際の決済システム統合（Stripe）
- [ ] LIFF SDK統合
- [ ] キャラクターイラストの差し替え
- [ ] ユーザー認証（オプション）
- [ ] 診断履歴の保存
- [ ] 相性診断機能
- [ ] タイプ別の詳細ページ

## ライセンス

プロトタイプ - 商用利用前に適切なライセンスを設定してください。
