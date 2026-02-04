import type { Todo } from '@/src/shared/types'
import { TodoItem } from './TodoItem'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
  onDetail: (id: number) => void
}

export function TodoList({ todos, onToggle, onDelete, onDetail }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>Todoがありません。新しいTodoを追加してください。</p>
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onDetail={onDetail}
        />
      ))}
    </ul>
  )
}
