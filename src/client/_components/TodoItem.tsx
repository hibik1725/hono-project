import type { Todo } from '@/src/shared/types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
  onDetail: (id: number) => void
}

export function TodoItem({ todo, onToggle, onDelete, onDetail }: TodoItemProps) {
  return (
    <li className="todo-item">
      <button
        className={`checkbox ${todo.completed ? 'completed' : ''}`}
        onClick={() => onToggle(todo.id, !todo.completed)}
        aria-label={todo.completed ? '未完了にする' : '完了にする'}
      >
        {todo.completed && '✓'}
      </button>
      <span className={`title ${todo.completed ? 'completed' : ''}`}>
        {todo.title}
      </span>
      <div className="actions">
        <a onClick={() => onDetail(todo.id)} style={{ marginRight: '8px' }}>
          詳細
        </a>
        <a onClick={() => onDelete(todo.id)} style={{ color: '#e74c3c' }}>
          削除
        </a>
      </div>
    </li>
  )
}
