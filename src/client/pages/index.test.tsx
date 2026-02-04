import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import HomePage from './index'

describe('HomePage', () => {
  const mockNavigate = vi.fn()
  const defaultProps = { navigate: mockNavigate, params: {} }

  beforeEach(() => {
    mockNavigate.mockClear()
  })

  describe('表示', () => {
    it('タイトルを表示する', () => {
      render(<HomePage {...defaultProps} />)
      expect(screen.getByRole('heading', { name: 'Todo App' })).toBeInTheDocument()
    })

    it('説明文を表示する', () => {
      render(<HomePage {...defaultProps} />)
      expect(screen.getByText(/Hono \+ React で作成した/)).toBeInTheDocument()
    })

    it('Todoリストへのボタンを表示する', () => {
      render(<HomePage {...defaultProps} />)
      expect(screen.getByRole('button', { name: 'Todoリストを見る' })).toBeInTheDocument()
    })
  })

  describe('ナビゲーション', () => {
    it('ボタンクリックで/todosに遷移する', () => {
      render(<HomePage {...defaultProps} />)
      fireEvent.click(screen.getByRole('button', { name: 'Todoリストを見る' }))
      expect(mockNavigate).toHaveBeenCalledWith('/todos')
    })

    it('ボタンは1回のみ遷移をトリガーする', () => {
      render(<HomePage {...defaultProps} />)
      fireEvent.click(screen.getByRole('button', { name: 'Todoリストを見る' }))
      expect(mockNavigate).toHaveBeenCalledTimes(1)
    })
  })
})
