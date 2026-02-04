---
name: add-todo-feature
description: |
  Todoアプリに新機能を追加。
  $ARGUMENTS には追加したい機能の説明を入力。
allowed-tools:
  - Read
  - Write
  - Edit
  - Bash
---

# 機能追加

$ARGUMENTS の内容に基づいて新機能を実装します。

## 実装手順

### 1. 型定義 (`src/shared/types.ts`)
```typescript
export interface NewFeature {
  // 新しい型を定義
}
```

### 2. API実装

**サービス** (`src/server/services/`):
```typescript
export const newService = {
  // ビジネスロジック
}
```

**ルート** (`src/server/routes/`):
```typescript
import { Hono } from 'hono'
const route = new Hono()
route.get('/', (c) => c.json({ ... }))
export default route
```

### 3. UIコンポーネント (`src/client/components/`)
```tsx
export function NewComponent({ ... }: Props) {
  return <div>...</div>
}
```

### 4. ページ (`src/client/pages/`)
```tsx
export function NewPage({ navigate }: PageProps) {
  return <div className="container">...</div>
}
```

### 5. ルーティング (`src/client/App.tsx`)
```typescript
// parseRoute に追加
if (path === '/new-page') {
  return { page: 'newPage' }
}

// switch に追加
case 'newPage':
  return <NewPage navigate={navigate} />
```

### 6. テスト (`__tests__/`)
```tsx
describe('NewComponent', () => {
  it('should render', () => {
    // ...
  })
})
```

## DB変更が必要な場合

```bash
# 1. db/schema.ts を編集
# 2. マイグレーション生成・適用
bun run db:generate && bun run db:migrate
```
