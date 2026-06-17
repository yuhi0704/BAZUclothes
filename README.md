# BAZUclothes

Y2K（2000年代）ファッションに特化したマーケットプレイス。
TikTokで見たコーデを「丸ごと」買える・出品できる体験を目指す。

- 単品購入 / ルック丸ごと購入
- 欲しい服のリクエスト（逆オファー）
- 出品（Stripe Connect Express）
- 決済は Stripe、カード情報はサイトに保存しない

## 技術構成

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS（ミニマル / モノクロ）
- Supabase（認証・DB・画像）※接続ポイント実装済み、Phase 1はシードデータで動作
- Stripe Connect Express（決済・出品者への分配）

## セットアップ

```bash
npm install
cp .env.local.example .env.local   # 必要な値を入れる
npm run dev
```

ブラウザで http://localhost:3000 を開く。

> Stripe / Supabase の環境変数が未設定でも、シードデータでサイトは動作します。
> 決済は env を設定すると有効になります（未設定時はカートで案内が表示されます）。

## 主な画面

| パス | 内容 |
| --- | --- |
| `/` | ホーム（ルック・新着） |
| `/looks` | ルック一覧 |
| `/look/[id]` | ルック詳細（丸ごとカート） |
| `/shop` | 単品一覧 |
| `/product/[id]` | 商品詳細 |
| `/requests` | 欲しいリクエスト（逆オファー） |
| `/sell` | 出品（手数料プレビュー付き） |
| `/cart` | カート / チェックアウト |
| `/seller/[id]` | 出品者のクローゼット |
| `/fees` | 手数料 |
| `/legal/tokushoho` | 特定商取引法に基づく表記 |
| `/legal/privacy` | プライバシーポリシー |

## 手数料（ローンチ期 → 通常期）

`src/lib/fees.ts` で管理。

| 種別 | ローンチ | 通常 |
| --- | --- | --- |
| 単品 | 5% | 8% |
| ルック | 6% | 8% |
| リクエスト | 6% | 8% |
| 交換（追い金） | 3% | 5% |

Stripe の決済手数料は別途。

## 決済の流れ（Stripe Connect Express）

1. 購入者がチェックアウト → `POST /api/checkout`
2. サーバー側で価格を再計算（改ざん防止）
3. Stripe Checkout セッションを作成
   - `application_fee_amount` にプラットフォーム手数料
   - `transfer_data.destination` に出品者の Connect アカウント
4. 決済成功 → `/checkout/success`

カード情報は Stripe のみが扱う。サイト/DBには保存しない。

## 次にやること（Phase 1 仕上げ → Phase 2）

- [ ] Supabase にテーブル作成（sellers / products / looks / orders）
- [ ] Supabase Auth でログイン有効化
- [ ] Stripe Connect Express の出品者オンボーディング画面
- [ ] Stripe Webhook（注文確定・返金）
- [ ] 画像アップロード（Supabase Storage）
- [ ] 特商法・プライバシーの内容を実態に合わせる
- [ ] （Phase 2）リクエスト/逆オファー・共同クローゼット・バズ表示

## 法務メモ（日本）

- 特商法表記・プライバシーポリシーは公開前に実情報へ。
- C2C仲介（運営者が在庫を持たない）の場合、古物商許可は不要なことが多いが、
  最寄り警察署（生活安全課）に一度確認するのが確実。
- 自分で仕入れて売る場合は古物商許可が必要。
