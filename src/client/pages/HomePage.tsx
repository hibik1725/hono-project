interface HomePageProps {
  navigate: (path: string) => void
}

export function HomePage({ navigate }: HomePageProps) {
  return (
    <div className="container">
      <h1>Todo App</h1>
      <p className="text-center mb-20">
        Hono + React で作成したTodoアプリケーションです。
      </p>
      <div className="text-center">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/todos')}
        >
          Todoリストを見る
        </button>
      </div>
    </div>
  )
}
