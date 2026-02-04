import { useState, useEffect } from 'react'
import type { PageProps } from '../../_router'
import type { Todo } from '@/src/shared/types'

export default function TodoDetailPage({ navigate, params }: PageProps) {
  const id = parseInt(params.id!, 10)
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
      <div className="max-w-xl mx-auto p-5">
        <h1 className="text-center mb-8 text-slate-800 text-2xl font-bold">Todo 詳細</h1>
        <p className="text-center">読み込み中...</p>
      </div>
    )
  }

  if (notFound || !todo) {
    return (
      <div className="max-w-xl mx-auto p-5">
        <h1 className="text-center mb-8 text-slate-800 text-2xl font-bold">Todoが見つかりません</h1>
        <p className="text-center mb-5">ID: {id} のTodoは存在しません。</p>
        <div className="text-center">
          <a
            onClick={() => navigate('/todos')}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            Todo リストに戻る
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto p-5">
      <h1 className="text-center mb-8 text-slate-800 text-2xl font-bold">Todo 詳細</h1>

      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <div className="mb-4">
          <label className="font-bold block mb-1">タイトル</label>
          <p className="text-lg">{todo.title}</p>
        </div>

        <div className="mb-4">
          <label className="font-bold block mb-1">ステータス</label>
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm text-white ${
              todo.completed ? 'bg-green-600' : 'bg-red-500'
            }`}
          >
            {todo.completed ? '完了' : '未完了'}
          </span>
        </div>

        <div className="mb-4">
          <label className="font-bold block mb-1">作成日時</label>
          <p>{new Date(todo.createdAt).toLocaleString('ja-JP')}</p>
        </div>

        <div className="mb-4">
          <label className="font-bold block mb-1">更新日時</label>
          <p>{new Date(todo.updatedAt).toLocaleString('ja-JP')}</p>
        </div>

        <div className="flex gap-2 mt-5">
          <button
            className={`px-4 py-2 text-sm border-none rounded-lg cursor-pointer font-bold transition-opacity text-white hover:opacity-90 ${
              todo.completed ? 'bg-red-500' : 'bg-green-600'
            }`}
            onClick={handleToggle}
          >
            {todo.completed ? '未完了にする' : '完了にする'}
          </button>
          <button
            className="px-4 py-2 text-sm border-none rounded-lg cursor-pointer font-bold transition-opacity bg-gray-400 text-white hover:opacity-90"
            onClick={handleDelete}
          >
            削除
          </button>
        </div>
      </div>

      <div className="text-center">
        <a
          onClick={() => navigate('/todos')}
          className="text-blue-500 cursor-pointer hover:underline"
        >
          Todo リストに戻る
        </a>
      </div>
    </div>
  )
}
