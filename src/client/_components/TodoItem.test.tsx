import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TodoItem } from './TodoItem'
import type { Todo } from '@/src/shared/types'

describe('TodoItem', () => {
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

  describe('表示', () => {
    it('Todoのタイトルを表示する', () => {
      render(<TodoItem todo={createMockTodo()} {...mockHandlers} />)
      expect(screen.getByText('テストTodo')).toBeInTheDocument()
    })

    it('未完了の場合、タイトルに取り消し線がない', () => {
      render(<TodoItem todo={createMockTodo({ completed: false })} {...mockHandlers} />)
      expect(screen.getByText('テストTodo')).not.toHaveClass('line-through')
    })

    it('完了の場合、タイトルに取り消し線がある', () => {
      render(<TodoItem todo={createMockTodo({ completed: true })} {...mockHandlers} />)
      expect(screen.getByText('テストTodo')).toHaveClass('line-through')
    })

    it('未完了の場合、チェックボックスにチェックマークがない', () => {
      render(<TodoItem todo={createMockTodo({ completed: false })} {...mockHandlers} />)
      const checkbox = screen.getByRole('button', { name: '完了にする' })
      expect(checkbox).not.toHaveTextContent('✓')
    })

    it('完了の場合、チェックボックスにチェックマークがある', () => {
      render(<TodoItem todo={createMockTodo({ completed: true })} {...mockHandlers} />)
      const checkbox = screen.getByRole('button', { name: '未完了にする' })
      expect(checkbox).toHaveTextContent('✓')
    })

    it('詳細リンクを表示する', () => {
      render(<TodoItem todo={createMockTodo()} {...mockHandlers} />)
      expect(screen.getByText('詳細')).toBeInTheDocument()
    })

    it('削除リンクを表示する', () => {
      render(<TodoItem todo={createMockTodo()} {...mockHandlers} />)
      expect(screen.getByText('削除')).toBeInTheDocument()
    })
  })

  describe('インタラクション', () => {
    it('チェックボックスクリックでonToggleが呼ばれる（未完了→完了）', () => {
      render(<TodoItem todo={createMockTodo({ id: 5, completed: false })} {...mockHandlers} />)
      fireEvent.click(screen.getByRole('button', { name: '完了にする' }))
      expect(mockHandlers.onToggle).toHaveBeenCalledWith(5, true)
    })

    it('チェックボックスクリックでonToggleが呼ばれる（完了→未完了）', () => {
      render(<TodoItem todo={createMockTodo({ id: 5, completed: true })} {...mockHandlers} />)
      fireEvent.click(screen.getByRole('button', { name: '未完了にする' }))
      expect(mockHandlers.onToggle).toHaveBeenCalledWith(5, false)
    })

    it('詳細リンククリックでonDetailが呼ばれる', () => {
      render(<TodoItem todo={createMockTodo({ id: 3 })} {...mockHandlers} />)
      fireEvent.click(screen.getByText('詳細'))
      expect(mockHandlers.onDetail).toHaveBeenCalledWith(3)
    })

    it('削除リンククリックでonDeleteが呼ばれる', () => {
      render(<TodoItem todo={createMockTodo({ id: 7 })} {...mockHandlers} />)
      fireEvent.click(screen.getByText('削除'))
      expect(mockHandlers.onDelete).toHaveBeenCalledWith(7)
    })
  })

  describe('アクセシビリティ', () => {
    it('未完了時、チェックボックスに適切なaria-labelがある', () => {
      render(<TodoItem todo={createMockTodo({ completed: false })} {...mockHandlers} />)
      expect(screen.getByRole('button', { name: '完了にする' })).toBeInTheDocument()
    })

    it('完了時、チェックボックスに適切なaria-labelがある', () => {
      render(<TodoItem todo={createMockTodo({ completed: true })} {...mockHandlers} />)
      expect(screen.getByRole('button', { name: '未完了にする' })).toBeInTheDocument()
    })
  })
})
