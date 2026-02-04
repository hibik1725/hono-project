import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import NotFoundPage from './404'

describe('NotFoundPage', () => {
  const mockNavigate = vi.fn()
  const defaultProps = { navigate: mockNavigate, params: {} }

  beforeEach(() => {
    mockNavigate.mockClear()
  })

  describe('表示', () => {
    it('404を表示する', () => {
      render(<NotFoundPage {...defaultProps} />)
      expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
    })

    it('エラーメッセージを表示する', () => {
      render(<NotFoundPage {...defaultProps} />)
      expect(screen.getByText('ページが見つかりません')).toBeInTheDocument()
    })

    it('ホームへのリンクを表示する', () => {
      render(<NotFoundPage {...defaultProps} />)
      expect(screen.getByText('ホームに戻る')).toBeInTheDocument()
    })
  })

  describe('ナビゲーション', () => {
    it('リンククリックでホームに遷移する', () => {
      render(<NotFoundPage {...defaultProps} />)
      fireEvent.click(screen.getByText('ホームに戻る'))
      expect(mockNavigate).toHaveBeenCalledWith('/')
    })
  })
})
