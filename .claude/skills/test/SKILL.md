---
name: test
description: Vitestでテストを実行
allowed-tools:
  - Bash
---

# テスト実行

Vitest で React コンポーネントのテストを実行します。

## コマンド

```bash
# すべてのテスト実行
bun test

# ウォッチモード
bun test --watch

# 特定ファイルのみ
bun test TodoItem.test.tsx

# カバレッジ付き
bun test --coverage
```

## テストファイルの配置

```
src/client/components/__tests__/
├── TodoItem.test.tsx
├── TodoList.test.tsx
└── TodoForm.test.tsx
```

## テストの書き方

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TodoItem } from '../TodoItem'

describe('TodoItem', () => {
  it('should render todo title', () => {
    render(<TodoItem todo={mockTodo} {...mockHandlers} />)
    expect(screen.getByText('タイトル')).toBeInTheDocument()
  })
})
```
