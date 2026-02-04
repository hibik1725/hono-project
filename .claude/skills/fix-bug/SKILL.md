---
name: fix-bug
description: |
  バグを調査・修正。$ARGUMENTS にバグの説明を入力。
allowed-tools:
  - Read
  - Edit
  - Grep
  - Bash
---

# バグ修正

$ARGUMENTS の内容に基づいてバグを調査・修正します。

## 調査手順

1. バグの再現確認
2. 関連コードの特定
3. 原因分析
4. 修正実施
5. テストで確認

## プロジェクト構造

```
src/
├── client/           # React SPA
│   ├── pages/        # ページ
│   └── components/   # コンポーネント
├── server/           # Hono API
│   ├── routes/       # エンドポイント
│   └── services/     # ビジネスロジック
└── shared/           # 共有型定義
```

## デバッグコマンド

```bash
# 開発サーバー
bun run dev

# APIのみ
bun run dev:server

# テスト
bun test
```

## よくある問題

| 症状 | 確認場所 |
|------|----------|
| API エラー | `src/server/routes/todos.ts` |
| 表示の問題 | `src/client/components/` |
| ルーティング | `src/client/App.tsx` |
| 型エラー | `src/shared/types.ts` |
| DB エラー | `db/schema.ts` |
