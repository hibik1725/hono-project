import { useState, useEffect } from 'react'
import type { Todo } from '@/src/shared/types'

interface TodoDetailPageProps {
  id: number
  navigate: (path: string) => void
}

export function TodoDetailPage({ id, navigate }: TodoDetailPageProps) {
  const [todo, setTodo] = useState<Todo | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const res = await fetch(`/api/todos/${id}`)
        if (res.ok) {
          const data = await res.json()
          setTodo(data)
        } else if (res.status === 404) {
          setNotFound(true)
        }
      } catch (error) {
        console.error('Failed to fetch todo:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchTodo()
  }, [id])

  const handleToggle = async () => {
    if (!todo) return
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      })
      if (res.ok) {
        const updated = await res.json()
        setTodo(updated)
      }
    } catch (error) {
      console.error('Failed to update todo:', error)
    }
  }

  const handleDelete = async () => {
    if (!confirm('本当に削除しますか？')) return
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        navigate('/todos')
      }
    } catch (error) {
      console.error('Failed to delete todo:', error)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <h1>Todo 詳細</h1>
        <p className="text-center">読み込み中...</p>
      </div>
    )
  }

  if (notFound || !todo) {
    return (
      <div className="container">
        <h1>Todoが見つかりません</h1>
        <p className="text-center mb-20">ID: {id} のTodoは存在しません。</p>
        <div className="text-center">
          <a onClick={() => navigate('/todos')}>Todo リストに戻る</a>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Todo 詳細</h1>

      <div className="card">
        <div className="detail-section">
          <label>タイトル</label>
          <p style={{ fontSize: '18px' }}>{todo.title}</p>
        </div>

        <div className="detail-section">
          <label>ステータス</label>
          <span className={`badge ${todo.completed ? 'badge-success' : 'badge-danger'}`}>
            {todo.completed ? '完了' : '未完了'}
          </span>
        </div>

        <div className="detail-section">
          <label>作成日時</label>
          <p>{new Date(todo.createdAt).toLocaleString('ja-JP')}</p>
        </div>

        <div className="detail-section">
          <label>更新日時</label>
          <p>{new Date(todo.updatedAt).toLocaleString('ja-JP')}</p>
        </div>

        <div className="flex gap-8 mt-20">
          <button
            className={`btn btn-sm ${todo.completed ? 'btn-danger' : 'btn-success'}`}
            onClick={handleToggle}
          >
            {todo.completed ? '未完了にする' : '完了にする'}
          </button>
          <button
            className="btn btn-sm btn-secondary"
            onClick={handleDelete}
          >
            削除
          </button>
        </div>
      </div>

      <div className="text-center">
        <a onClick={() => navigate('/todos')}>Todo リストに戻る</a>
      </div>
    </div>
  )
}
