# ポートフォリオサイトの規約

- **トップ（`src/features/front/`）の作品に置くリンクは「詳しく見る」だけ。** 動画・論文・デモ・公式サイトは、飛んだ先の詳細ページに置く（2026-11-25 本人の指示）。プロフィール面の SNS と経歴は作品ではないので対象外
- 外すリンクは、先に詳細ページの `links` か埋め込みに同じ物があるかを確かめる
- 架空のゲームの攻略本は `src/content/books.ts` に 1 件足し、本文を `src/app/books/<id>/page.tsx` に作る。トップの札は自動で並ぶ
- 構成と feature 境界は `.agent/rules/general.md`

## 検証

変更のあとに走らせるコマンド。

- lint: `npm run lint`
- 型チェック: `npx tsc --noEmit`
- ビルド: `npm run build`
- デモの検査: `npm run check:demo-privacy`・`npm run check:local-demo-backend`・`npm run check:demo-migration`（どれも数秒）
- デモの画面検査: `npm run check:couple-demo`・`npm run check:cogni-demo`。127.0.0.1:3100 で動くサイトを Playwright で回し、`public/images/works/` の画像を撮り直す
- 実物の確認: `preview_start {name: "portfolio-dev"}`（port 3000）でトップと変えたページを開く

考え方は `~/.claude/rules/verification.md`。
