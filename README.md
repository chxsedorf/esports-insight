# E-SPORTS INSIGHT (microCMS連携版)

eスポーツ系Webメディアの本格運用を想定した Next.js + microCMS テンプレートです。

## 1. 必要なもの
- microCMS のサービス
- `news` という API（リスト形式推奨）
- 以下のフィールド
  - `title`（テキストフィールド）
  - `excerpt`（テキストエリア）
  - `category`（テキストフィールド）
  - `author`（テキストフィールド）
  - `readTime`（テキストフィールド）
  - `imageLabel`（テキストフィールド）
  - `body`（複数行テキスト or リッチエディタ）

## 2. 環境変数
`.env.local.example` をコピーして `.env.local` を作成し、値を入れてください。

```bash
cp .env.local.example .env.local
```

## 3. セットアップ
```bash
npm install
npm run dev
```

## 4. 主なページ
- `/` トップページ
- `/articles` 記事一覧
- `/articles/[slug]` 記事詳細

## 5. 次に追加すると良いもの
- Draft Mode
- OGP画像自動生成
- JSON-LD
- microCMS画像フィールド
- お問い合わせフォーム本実装
