import type { Todo } from '@/src/shared/types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
  onDetail: (id: number) => void
}

export function TodoItem({ todo, onToggle, onDelete, onDetail }: TodoItemProps) {
  return (
    <li className="flex items-center px-4 py-3 bg-white rounded-lg mb-2 shadow-sm">
      <button
        className={`w-6 h-6 rounded-full border-2 bg-transparent cursor-pointer mr-3 flex items-center justify-center shrink-0 ${
          todo.completed
            ? 'border-green-600 bg-green-600 text-white'
            : 'border-gray-300'
        }`}
        onClick={() => onToggle(todo.id, !todo.completed)}
        aria-label={todo.completed ? '未完了にする' : '完了にする'}
      >
        {todo.completed && '✓'}
      </button>
      <span
        className={`flex-1 ${
          todo.completed ? 'line-through text-gray-400' : ''
        }`}
      >
        {todo.title}
      </span>
      <div className="ml-2">
        <a
          onClick={() => onDetail(todo.id)}
          className="text-blue-500 cursor-pointer hover:underline mr-2"
        >
          詳細
        </a>
        <a
          onClick={() => onDelete(todo.id)}
          className="text-red-500 cursor-pointer hover:underline"
        >
          削除
        </a>
      </div>
    </li>
  )
}
