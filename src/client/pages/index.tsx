import type { PageProps } from '../_router'

export default function HomePage({ navigate }: PageProps) {
  return (
    <div className="max-w-xl mx-auto p-5">
      <h1 className="text-center mb-8 text-slate-800 text-2xl font-bold">Todo App</h1>
      <p className="text-center mb-5">
        Hono + React で作成したTodoアプリケーションです。
      </p>
      <div className="text-center">
        <button
          className="px-6 py-3 border-none rounded-lg text-base cursor-pointer font-bold transition-opacity bg-blue-500 text-white hover:opacity-90"
          onClick={() => navigate('/todos')}
        >
          Todoリストを見る
        </button>
      </div>
    </div>
  )
}
