import { useState, type FormEvent } from 'react'

interface TodoFormProps {
  onSubmit: (title: string) => void
}

export function TodoForm({ onSubmit }: TodoFormProps) {
  const [title, setTitle] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || isSubmitting) return

    setIsSubmitting(true)
    try {
      await onSubmit(title.trim())
      setTitle('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="新しいTodoを入力..."
        disabled={isSubmitting}
      />
      <button
        type="submit"
        className="btn btn-primary"
        disabled={isSubmitting || !title.trim()}
      >
        {isSubmitting ? '追加中...' : '追加'}
      </button>
    </form>
  )
}
