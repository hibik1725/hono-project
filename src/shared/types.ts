// Todo型定義
export interface Todo {
  id: number
  title: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

export interface CreateTodoInput {
  title: string
}

export interface UpdateTodoInput {
  title?: string
  completed?: boolean
}

// API レスポンス型
export interface TodosResponse {
  todos: Todo[]
  total: number
  completed: number
  pending: number
}

export interface ErrorResponse {
  error: string
}
