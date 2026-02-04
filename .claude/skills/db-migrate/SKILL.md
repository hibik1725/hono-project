---
name: db-migrate
description: Drizzleマイグレーションを生成・実行
allowed-tools:
  - Bash
---

# DBマイグレーション

Drizzle ORM でデータベーススキーマを管理します。

## コマンド

```bash
# マイグレーションファイル生成
bun run db:generate

# マイグレーション適用
bun run db:migrate

# スキーマを直接プッシュ（開発用）
bunx drizzle-kit push
```

## ファイル構成

```
db/
├── schema.ts      # スキーマ定義
├── index.ts       # DB接続
└── migrations/    # マイグレーションファイル
```

## スキーマ変更の手順

1. `db/schema.ts` を編集
2. `bun run db:generate` でマイグレーション生成
3. `bun run db:migrate` で適用

## 現在のスキーマ

```typescript
// db/schema.ts
export const todos = sqliteTable('todos', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  completed: integer('completed', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }),
  updatedAt: integer('updated_at', { mode: 'timestamp' }),
})
```
