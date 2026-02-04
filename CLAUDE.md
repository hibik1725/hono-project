# Todo App - Claude Code ガイド

Hono + React で構築されたモノリシック Todo アプリケーション。

## 技術スタック

| カテゴリ | 技術 |
|---------|------|
| バックエンド | Hono |
| フロントエンド | React 19 (SPA) |
| データベース | SQLite + Drizzle ORM |
| ビルド | Vite |
| テスト | Vitest + Testing Library |
| ランタイム | Bun |

## ディレクトリ構成（コロケーションパターン）

```
src/
├── client/                 # React SPA
│   ├── pages/              # ページ（ファイルベースルーティング風）
│   │   ├── index.tsx       # ホームページ
│   │   ├── index.test.tsx
│   │   ├── 404.tsx         # 404ページ
│   │   ├── 404.test.tsx
│   │   └── todos/          # Todoページ群
│   │       ├── index.tsx   # Todo一覧ページ
│   │       ├── [id].tsx    # Todo詳細ページ
│   │       ├── _components/  # Todoページ用コンポーネント
│   │       │   ├── TodoItem.tsx
│   │       │   ├── TodoItem.test.tsx
│   │       │   ├── TodoList.tsx
│   │       │   ├── TodoList.test.tsx
│   │       │   ├── TodoForm.tsx
│   │       │   └── TodoForm.test.tsx
│   │       └── _hooks/     # Todoページ用フック
│   │           ├── useTodos.ts
│   │           └── useTodos.test.ts
│   ├── App.tsx             # ルーティング
│   ├── App.test.tsx
│   ├── router.tsx          # ルーター定義
│   ├── main.tsx            # エントリポイント
│   └── index.css           # スタイル
│
├── server/                 # Hono API（コロケーション）
│   ├── routes/             # APIルート
│   │   ├── todos.ts
│   │   └── todos.test.ts
│   ├── services/           # ビジネスロジック
│   │   ├── todoService.ts
│   │   └── todoService.test.ts
│   └── index.ts            # サーバーエントリ
│
└── shared/                 # 共有コード
    └── types.ts            # 型定義

db/
├── schema.ts               # Drizzleスキーマ
├── index.ts                # DB接続
└── migrations/
```

## コーディング規約

### 型定義

- 型定義には `interface` を使用する（`type` は使用しない）

```typescript
// Good
interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
}

// Bad
type TodoItemProps = {
  todo: Todo
  onToggle: (id: number) => void
}
```

### ページコンポーネントのProps

ページコンポーネントが受け取るpropsは以下の命名に統一する：

| props名 | 型 | 説明 |
|---------|-----|------|
| `navigate` | `(path: string) => void` | ページ遷移関数 |
| `id` | `number` | リソースID（詳細ページ等） |

```typescript
interface HomePageProps {
  navigate: (path: string) => void
}

interface TodoDetailPageProps {
  id: number
  navigate: (path: string) => void
}
```

### コロケーションルール

- テストファイルはソースファイルの隣に配置（`*.test.ts` / `*.test.tsx`）
- `__tests__/` ディレクトリは**禁止**（client / server 両方）
- アンダースコアプレフィックス（`_`）でプライベートディレクトリを示す
  - `_components/` - 共有コンポーネント
  - `_hooks/` - カスタムフック
  - `_constants/` - 定数（必要に応じて追加）
  - `_utils/` - ユーティリティ（必要に応じて追加）

#### サーバー側のコロケーション

```
src/server/
├── routes/
│   ├── todos.ts          # ルート実装
│   └── todos.test.ts     # ルートのテスト
├── services/
│   ├── todoService.ts      # サービス実装
│   └── todoService.test.ts # サービスのテスト
└── index.ts
```

## コマンド

```bash
bun run dev          # 開発（クライアント:5173 + サーバー:3000）
bun run dev:client   # Viteのみ起動
bun run dev:server   # Honoサーバーのみ起動
bun run build        # 本番ビルド
bun run start        # 本番サーバー起動
bun run test         # テスト実行
bun run db:generate  # マイグレーション生成
bun run db:migrate   # マイグレーション適用
```

## API エンドポイント

| Method | Path | 説明 |
|--------|------|------|
| GET | `/api/todos` | Todo一覧取得 |
| POST | `/api/todos` | Todo作成 |
| GET | `/api/todos/:id` | Todo詳細取得 |
| PUT | `/api/todos/:id` | Todo更新 |
| DELETE | `/api/todos/:id` | Todo削除 |

## 開発フロー

### 新機能追加

1. **型定義**: `src/shared/types.ts` に追加
2. **API**: `src/server/routes/` と `src/server/services/` に実装（テストも横に配置）
3. **フック**: 該当ページの `_hooks/` にカスタムフック追加（テストも横に配置）
4. **コンポーネント**: 該当ページの `_components/` に追加（テストも横に配置）
5. **ページ**: `src/client/pages/` にページ追加（テストも横に配置）
6. **ルーティング**: `src/client/router.tsx` に追加

### DB変更

```bash
# 1. db/schema.ts を編集
# 2. マイグレーション生成
bun run db:generate
# 3. 適用
bun run db:migrate
```

## アーキテクチャ

```
[React SPA] <---> [Hono API] <---> [SQLite]
   :5173            :3000
     |                |
   Vite            Bun
  (開発時proxy)
```

- **開発時**: Vite(5173) → proxy → Hono(3000)
- **本番時**: Hono が静的ファイルも配信

## Claude Code Skills

| スキル | 説明 |
|--------|------|
| `/dev` | 開発サーバー起動 |
| `/test` | テスト実行 |
| `/db-migrate` | DBマイグレーション |
| `/add-todo-feature` | 機能追加 |
| `/fix-bug` | バグ修正 |
