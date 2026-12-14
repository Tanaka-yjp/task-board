# CLAUDE.md

## プロジェクト概要

- プロジェクト名: task-board
- 内容: タスクの追加・完了切り替え・削除ができるタスクボードアプリ

## 言語ルール

- 返答は必ず日本語で行う

## ファイルの扱い

- task-board の外のファイルは、確認なしに読まない

## 技術スタック

- React 19(JavaScript / JSX。TypeScript は使わない)
- 開発環境・ビルド: Vite 8(開発サーバーは `npm run dev`、ビルドは `npm run build`)
- スタイル: 素の CSS(`src/index.css`)
- データの保存先: ブラウザのローカルストレージ(キーは `task-board:tasks`)
- 公開先: GitHub Pages(GitHub Actions で自動デプロイ)
- 上記以外の外部ライブラリが必要になった場合は、追加する前にユーザーに確認する

## コンポーネントの命名規約

- コンポーネント名とファイル名は同じ名前のパスカルケースにする(例: `TaskItem` → `TaskItem.jsx`)
- 1ファイルに1コンポーネントとし、`src/components/` に置く(画面全体を管理する `App.jsx` のみ `src/` 直下)
- 親から渡す操作用の props は `on` + 動詞にする(例: `onAdd`、`onToggle`、`onDelete`)
- コンポーネント内のイベント処理関数は `handle` + イベント名にする(例: `handleSubmit`)
- CSS のクラス名はケバブケースにする(例: `task-item`)

## Git運用ルール

- コードを変更するたびに、コミットして GitHub にプッシュする(都度の確認は不要)
- コミットは変更内容ごとに分け、メッセージは日本語で何を変更したかを簡潔に書く
- プッシュ前に `npm run build` が通ることを確認する
- プッシュに失敗したら、強制プッシュ(`--force`)はせず、原因をユーザーに報告する
- リポジトリは公開(Public)する前提のため(履歴も公開される)、APIキー・パスワード・`.env` などの機密情報はコミットしない
- `node_modules/` と `dist/` は `.gitignore` に入れ、コミットしない

## GitHubリポジトリ

https://github.com/Tanaka-yjp/task-board

## デプロイ先

https://tanaka-yjp.github.io/task-board/

- `main` にプッシュすると `.github/workflows/deploy.yml` が自動でビルド・公開する
- リポジトリを Private にすると、無料プランでは公開が止まる
