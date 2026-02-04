import { useTodos } from '../_hooks/useTodos'
import { TodoList } from '../_components/TodoList'
import { TodoForm } from '../_components/TodoForm'

interface TodosPageProps {
  navigate: (path: string) => void
}

export function TodosPage({ navigate }: TodosPageProps) {
  const { todos, stats, loading, create, toggle, remove } = useTodos()

  if (loading) {
    return (
      <div className="container">
        <h1>Todo リスト</h1>
        <p className="text-center">読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Todo リスト</h1>

      <div className="card stats">
        <span>全体: {stats.total}</span>
        <span className="completed">完了: {stats.completed}</span>
        <span className="pending">未完了: {stats.pending}</span>
      </div>

      <TodoForm onSubmit={create} />

      <TodoList
        todos={todos}
        onToggle={toggle}
        onDelete={remove}
        onDetail={(id) => navigate(`/todos/${id}`)}
      />

      <div className="text-center mt-20">
        <a onClick={() => navigate('/')}>ホームに戻る</a>
      </div>
    </div>
  )
}
