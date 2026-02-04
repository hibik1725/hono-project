import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'
import { useTodos } from './useTodos'

const mockFetch = vi.fn()
global.fetch = mockFetch

describe('useTodos', () => {
  beforeEach(() => {
    mockFetch.mockClear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  const mockTodosResponse = {
    todos: [
      { id: 1, title: 'Todo 1', completed: false, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
      { id: 2, title: 'Todo 2', completed: true, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
    ],
    total: 2,
    completed: 1,
    pending: 1,
  }

  describe('初期化', () => {
    it('初期状態でloadingがtrueになる', () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockTodosResponse),
      })

      const { result } = renderHook(() => useTodos())
      expect(result.current.loading).toBe(true)
    })

    it('データ取得後にloadingがfalseになる', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockTodosResponse),
      })

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })
    })

    it('初期化時にTodoリストを取得する', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockTodosResponse),
      })

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.todos).toHaveLength(2)
      })
      expect(result.current.todos[0]?.title).toBe('Todo 1')
    })

    it('statsを正しく設定する', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockTodosResponse),
      })

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.stats).toEqual({
          total: 2,
          completed: 1,
          pending: 1,
        })
      })
    })
  })

  describe('create', () => {
    it('新しいTodoを作成してリストを更新する', async () => {
      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ todos: [], total: 0, completed: 0, pending: 0 }),
        })
        .mockResolvedValueOnce({ ok: true })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTodosResponse),
        })

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        await result.current.create('New Todo')
      })

      expect(mockFetch).toHaveBeenCalledWith('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'New Todo' }),
      })
    })
  })

  describe('toggle', () => {
    it('Todoの完了状態を更新する', async () => {
      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTodosResponse),
        })
        .mockResolvedValueOnce({ ok: true })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTodosResponse),
        })

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        await result.current.toggle(1, true)
      })

      expect(mockFetch).toHaveBeenCalledWith('/api/todos/1', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: true }),
      })
    })
  })

  describe('remove', () => {
    it('Todoを削除してリストを更新する', async () => {
      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTodosResponse),
        })
        .mockResolvedValueOnce({ ok: true })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ todos: [], total: 0, completed: 0, pending: 0 }),
        })

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        await result.current.remove(1)
      })

      expect(mockFetch).toHaveBeenCalledWith('/api/todos/1', {
        method: 'DELETE',
      })
    })
  })

  describe('refetch', () => {
    it('手動でTodoリストを再取得できる', async () => {
      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ todos: [], total: 0, completed: 0, pending: 0 }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockTodosResponse),
        })

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.todos).toHaveLength(0)

      await act(async () => {
        await result.current.refetch()
      })

      expect(result.current.todos).toHaveLength(2)
    })
  })

  describe('エラーハンドリング', () => {
    it('fetch失敗時にエラーをログ出力する', async () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      const { result } = renderHook(() => useTodos())

      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(consoleError).toHaveBeenCalledWith('Failed to fetch todos:', expect.any(Error))
      consoleError.mockRestore()
    })
  })
})
