import type { PageProps } from '../../_router'
import { useTodos } from '../../_hooks/useTodos'
import { TodoList } from '../../_components/TodoList'
import { TodoForm } from '../../_components/TodoForm'

export default function TodosPage({ navigate }: PageProps) {
  const { todos, stats, loading, create, toggle, remove } = useTodos()

  if (loading) {
    return (
      <div className="max-w-xl mx-auto p-5">
        <h1 className="text-center mb-8 text-slate-800 text-2xl font-bold">Todo リスト</h1>
        <p className="text-center">読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto p-5">
      <h1 className="text-center mb-8 text-slate-800 text-2xl font-bold">Todo リスト</h1>

      <div className="bg-white rounded-lg shadow-sm p-4 mb-4 flex justify-between">
        <span>全体: {stats.total}</span>
        <span className="text-green-600">完了: {stats.completed}</span>
        <span className="text-red-500">未完了: {stats.pending}</span>
      </div>

      <TodoForm onSubmit={create} />

      <TodoList
        todos={todos}
        onToggle={toggle}
        onDelete={remove}
        onDetail={(id) => navigate(`/todos/${id}`)}
      />

      <div className="text-center mt-5">
        <a
          onClick={() => navigate('/')}
          className="text-blue-500 cursor-pointer hover:underline"
        >
          ホームに戻る
        </a>
      </div>
    </div>
  )
}
