import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { TodoList } from './TodoList'
import type { Todo } from '@/src/shared/types'

describe('TodoList', () => {
  const createMockTodo = (overrides: Partial<Todo> = {}): Todo => ({
    id: 1,
    title: 'テストTodo',
    completed: false,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    ...overrides,
  })

  const createMockHandlers = () => ({
    onToggle: vi.fn(),
    onDelete: vi.fn(),
    onDetail: vi.fn(),
  })

  let mockHandlers: ReturnType<typeof createMockHandlers>

  beforeEach(() => {
    mockHandlers = createMockHandlers()
  })

  describe('空の状態', () => {
    it('Todoがない場合、空のメッセージを表示する', () => {
      render(<TodoList todos={[]} {...mockHandlers} />)
      expect(screen.getByText(/Todoがありません/)).toBeInTheDocument()
    })

    it('Todoがない場合、追加を促すメッセージを表示する', () => {
      render(<TodoList todos={[]} {...mockHandlers} />)
      expect(screen.getByText(/新しいTodoを追加してください/)).toBeInTheDocument()
    })

    it('Todoがない場合、リストが表示されない', () => {
      render(<TodoList todos={[]} {...mockHandlers} />)
      expect(screen.queryByRole('list')).not.toBeInTheDocument()
    })
  })

  describe('一覧表示', () => {
    it('単一のTodoを表示する', () => {
      const todos = [createMockTodo({ id: 1, title: '買い物' })]
      render(<TodoList todos={todos} {...mockHandlers} />)
      expect(screen.getByText('買い物')).toBeInTheDocument()
    })

    it('複数のTodoを表示する', () => {
      const todos = [
        createMockTodo({ id: 1, title: 'Todo 1' }),
        createMockTodo({ id: 2, title: 'Todo 2' }),
        createMockTodo({ id: 3, title: 'Todo 3' }),
      ]
      render(<TodoList todos={todos} {...mockHandlers} />)
      expect(screen.getByText('Todo 1')).toBeInTheDocument()
      expect(screen.getByText('Todo 2')).toBeInTheDocument()
      expect(screen.getByText('Todo 3')).toBeInTheDocument()
    })

    it('Todoの数だけリストアイテムが表示される', () => {
      const todos = [
        createMockTodo({ id: 1, title: 'Todo 1' }),
        createMockTodo({ id: 2, title: 'Todo 2' }),
      ]
      render(<TodoList todos={todos} {...mockHandlers} />)
      const listItems = screen.getAllByRole('listitem')
      expect(listItems).toHaveLength(2)
    })

    it('完了・未完了のTodoが混在して表示される', () => {
      const todos = [
        createMockTodo({ id: 1, title: '未完了Todo', completed: false }),
        createMockTodo({ id: 2, title: '完了Todo', completed: true }),
      ]
      render(<TodoList todos={todos} {...mockHandlers} />)
      expect(screen.getByText('未完了Todo')).not.toHaveClass('line-through')
      expect(screen.getByText('完了Todo')).toHaveClass('line-through')
    })
  })

  describe('イベントハンドラーの伝播', () => {
    it('TodoItemのonToggleが正しく伝播する', () => {
      const todos = [createMockTodo({ id: 42, completed: false })]
      render(<TodoList todos={todos} {...mockHandlers} />)
      fireEvent.click(screen.getByRole('button', { name: '完了にする' }))
      expect(mockHandlers.onToggle).toHaveBeenCalledWith(42, true)
    })

    it('TodoItemのonDeleteが正しく伝播する', () => {
      const todos = [createMockTodo({ id: 99 })]
      render(<TodoList todos={todos} {...mockHandlers} />)
      fireEvent.click(screen.getByText('削除'))
      expect(mockHandlers.onDelete).toHaveBeenCalledWith(99)
    })

    it('TodoItemのonDetailが正しく伝播する', () => {
      const todos = [createMockTodo({ id: 77 })]
      render(<TodoList todos={todos} {...mockHandlers} />)
      fireEvent.click(screen.getByText('詳細'))
      expect(mockHandlers.onDetail).toHaveBeenCalledWith(77)
    })

    it('複数のTodoで正しいIDがハンドラーに渡される', () => {
      const todos = [
        createMockTodo({ id: 1, title: 'First' }),
        createMockTodo({ id: 2, title: 'Second' }),
      ]
      render(<TodoList todos={todos} {...mockHandlers} />)

      // 2番目のTodoの詳細をクリック
      const secondItem = screen.getByText('Second').closest('li')!
      fireEvent.click(within(secondItem).getByText('詳細'))

      expect(mockHandlers.onDetail).toHaveBeenCalledWith(2)
    })
  })
})
