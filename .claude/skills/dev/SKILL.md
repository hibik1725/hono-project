---
name: dev
description: 開発サーバーを起動（React + Hono）
allowed-tools:
  - Bash
---

# 開発サーバー起動

Hono API サーバーと Vite 開発サーバーを同時に起動します。

## コマンド

```bash
# 両方同時に起動
bun run dev

# 個別に起動
bun run dev:client   # Vite (React): http://localhost:5173
bun run dev:server   # Hono API: http://localhost:3000
```

## URL

- フロントエンド: http://localhost:5173
- API: http://localhost:3000/api/todos

## 開発時の構成

```
ブラウザ → Vite(:5173) → proxy(/api/*) → Hono(:3000)
```

## トラブルシューティング

### ポートが使用中
```bash
pkill -f "vite"
pkill -f "bun.*server"
```

### DBエラー
```bash
bunx drizzle-kit push
```
