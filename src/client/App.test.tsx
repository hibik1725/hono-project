import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from './App'

// fetchのモック
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('App', () => {
  const originalLocation = window.location

  beforeEach(() => {
    mockFetch.mockClear()
    // デフォルトのfetchレスポンス
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ todos: [], total: 0, completed: 0, pending: 0 }),
    })
  })

  afterEach(() => {
    // locationを元に戻す
    Object.defineProperty(window, 'location', {
      value: originalLocation,
      writable: true,
    })
  })

  const setPath = (path: string) => {
    Object.defineProperty(window, 'location', {
      value: { pathname: path },
      writable: true,
    })
  }

  describe('ルーティング', () => {
    it('/ でHomePageを表示する', () => {
      setPath('/')
      render(<App />)
      expect(screen.getByRole('heading', { name: 'Todo App' })).toBeInTheDocument()
    })

    it('/todos でTodosPageを表示する', async () => {
      setPath('/todos')
      render(<App />)
      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Todo リスト' })).toBeInTheDocument()
      })
    })

    it('/todos/123 でTodoDetailPageを表示する', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({
          id: 123,
          title: 'Test Todo',
          completed: false,
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z',
        }),
      })
      setPath('/todos/123')
      render(<App />)
      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Todo 詳細' })).toBeInTheDocument()
      })
    })

    it('/unknown でNotFoundPageを表示する', () => {
      setPath('/unknown')
      render(<App />)
      expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
    })

    it('/invalid/path でNotFoundPageを表示する', () => {
      setPath('/invalid/path')
      render(<App />)
      expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
    })
  })

  describe('ナビゲーション', () => {
    it('HomePageからTodosPageに遷移できる', async () => {
      setPath('/')
      render(<App />)

      fireEvent.click(screen.getByRole('button', { name: 'Todoリストを見る' }))

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Todo リスト' })).toBeInTheDocument()
      })
    })

    it('TodosPageからHomePageに遷移できる', async () => {
      setPath('/todos')
      render(<App />)

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Todo リスト' })).toBeInTheDocument()
      })

      fireEvent.click(screen.getByText('ホームに戻る'))

      expect(screen.getByRole('heading', { name: 'Todo App' })).toBeInTheDocument()
    })

    it('NotFoundPageからHomePageに遷移できる', () => {
      setPath('/unknown')
      render(<App />)

      fireEvent.click(screen.getByText('ホームに戻る'))

      expect(screen.getByRole('heading', { name: 'Todo App' })).toBeInTheDocument()
    })
  })
})
