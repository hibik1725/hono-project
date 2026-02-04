import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { TodoForm } from './TodoForm'

describe('TodoForm', () => {
  let mockOnSubmit: ReturnType<typeof vi.fn>

  beforeEach(() => {
    mockOnSubmit = vi.fn()
  })

  describe('初期表示', () => {
    it('入力フィールドを表示する', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      expect(screen.getByPlaceholderText('新しいTodoを入力...')).toBeInTheDocument()
    })

    it('追加ボタンを表示する', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      expect(screen.getByRole('button', { name: '追加' })).toBeInTheDocument()
    })

    it('入力フィールドが空の状態で表示される', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      expect(screen.getByPlaceholderText('新しいTodoを入力...')).toHaveValue('')
    })

    it('初期状態でボタンが無効化されている', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      expect(screen.getByRole('button', { name: '追加' })).toBeDisabled()
    })
  })

  describe('入力時の動作', () => {
    it('テキスト入力でボタンが有効化される', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: 'New Todo' },
      })
      expect(screen.getByRole('button', { name: '追加' })).not.toBeDisabled()
    })

    it('空白のみの入力ではボタンが無効のまま', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: '   ' },
      })
      expect(screen.getByRole('button', { name: '追加' })).toBeDisabled()
    })

    it('入力をクリアするとボタンが無効化される', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      const input = screen.getByPlaceholderText('新しいTodoを入力...')

      fireEvent.change(input, { target: { value: 'Some text' } })
      expect(screen.getByRole('button', { name: '追加' })).not.toBeDisabled()

      fireEvent.change(input, { target: { value: '' } })
      expect(screen.getByRole('button', { name: '追加' })).toBeDisabled()
    })
  })

  describe('フォーム送信', () => {
    it('送信時にonSubmitがトリム済みの値で呼ばれる', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)

      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: '  New Todo  ' },
      })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      expect(mockOnSubmit).toHaveBeenCalledWith('New Todo')
    })

    it('送信時にonSubmitが1回だけ呼ばれる', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)

      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: 'Test' },
      })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      expect(mockOnSubmit).toHaveBeenCalledTimes(1)
    })

    it('空白のみの場合は送信されない', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)

      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: '   ' },
      })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      expect(mockOnSubmit).not.toHaveBeenCalled()
    })

    it('空の場合は送信されない', () => {
      render(<TodoForm onSubmit={mockOnSubmit} />)
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)
      expect(mockOnSubmit).not.toHaveBeenCalled()
    })
  })

  describe('送信後の状態', () => {
    it('送信後に入力フィールドがクリアされる', async () => {
      mockOnSubmit.mockResolvedValue(undefined)
      render(<TodoForm onSubmit={mockOnSubmit} />)

      const input = screen.getByPlaceholderText('新しいTodoを入力...')
      fireEvent.change(input, { target: { value: 'New Todo' } })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      await waitFor(() => {
        expect(input).toHaveValue('')
      })
    })

    it('送信後にボタンが無効化される', async () => {
      mockOnSubmit.mockResolvedValue(undefined)
      render(<TodoForm onSubmit={mockOnSubmit} />)

      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: 'New Todo' },
      })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      await waitFor(() => {
        expect(screen.getByRole('button', { name: '追加' })).toBeDisabled()
      })
    })
  })

  describe('送信中の状態', () => {
    it('送信中はボタンテキストが「追加中...」になる', async () => {
      let resolveSubmit: () => void
      mockOnSubmit.mockImplementation(
        () => new Promise<void>((resolve) => { resolveSubmit = resolve })
      )

      render(<TodoForm onSubmit={mockOnSubmit} />)

      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: 'Test' },
      })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      await waitFor(() => {
        expect(screen.getByRole('button', { name: '追加中...' })).toBeInTheDocument()
      })

      resolveSubmit!()
    })

    it('送信中は入力フィールドが無効化される', async () => {
      let resolveSubmit: () => void
      mockOnSubmit.mockImplementation(
        () => new Promise<void>((resolve) => { resolveSubmit = resolve })
      )

      render(<TodoForm onSubmit={mockOnSubmit} />)

      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: 'Test' },
      })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      await waitFor(() => {
        expect(screen.getByPlaceholderText('新しいTodoを入力...')).toBeDisabled()
      })

      resolveSubmit!()
    })

    it('送信中はボタンが無効化される', async () => {
      let resolveSubmit: () => void
      mockOnSubmit.mockImplementation(
        () => new Promise<void>((resolve) => { resolveSubmit = resolve })
      )

      render(<TodoForm onSubmit={mockOnSubmit} />)

      fireEvent.change(screen.getByPlaceholderText('新しいTodoを入力...'), {
        target: { value: 'Test' },
      })
      fireEvent.submit(screen.getByRole('button', { name: '追加' }).closest('form')!)

      await waitFor(() => {
        expect(screen.getByRole('button', { name: '追加中...' })).toBeDisabled()
      })

      resolveSubmit!()
    })
  })
})
