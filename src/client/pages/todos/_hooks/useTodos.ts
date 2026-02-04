import { useState, useEffect, useCallback } from 'react'
import type { Todo, TodosResponse } from '@/src/shared/types'

interface TodoStats {
  total: number
  completed: number
  pending: number
}

interface UseTodosReturn {
  todos: Todo[]
  stats: TodoStats
  loading: boolean
  create: (title: string) => Promise<void>
  toggle: (id: number, completed: boolean) => Promise<void>
  remove: (id: number) => Promise<void>
  refetch: () => Promise<void>
}

export function useTodos(): UseTodosReturn {
  const [todos, setTodos] = useState<Todo[]>([])
  const [stats, setStats] = useState<TodoStats>({ total: 0, completed: 0, pending: 0 })
  const [loading, setLoading] = useState(true)

  const fetchTodos = useCallback(async () => {
    try {
      const res = await fetch('/api/todos')
      const data: TodosResponse = await res.json()
      setTodos(data.todos)
      setStats({
        total: data.total,
        completed: data.completed,
        pending: data.pending,
      })
    } catch (error) {
      console.error('Failed to fetch todos:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  const create = useCallback(async (title: string) => {
    try {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      })
      if (res.ok) {
        await fetchTodos()
      }
    } catch (error) {
      console.error('Failed to create todo:', error)
    }
  }, [fetchTodos])

  const toggle = useCallback(async (id: number, completed: boolean) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed }),
      })
      if (res.ok) {
        await fetchTodos()
      }
    } catch (error) {
      console.error('Failed to update todo:', error)
    }
  }, [fetchTodos])

  const remove = useCallback(async (id: number) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        await fetchTodos()
      }
    } catch (error) {
      console.error('Failed to delete todo:', error)
    }
  }, [fetchTodos])

  return {
    todos,
    stats,
    loading,
    create,
    toggle,
    remove,
    refetch: fetchTodos,
  }
}
