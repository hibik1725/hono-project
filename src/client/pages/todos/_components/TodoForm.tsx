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
    <form className="flex gap-2 mb-5" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="新しいTodoを入力..."
        disabled={isSubmitting}
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-base outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        className="px-6 py-3 border-none rounded-lg text-base cursor-pointer font-bold transition-opacity bg-blue-500 text-white hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
        disabled={isSubmitting || !title.trim()}
      >
        {isSubmitting ? '追加中...' : '追加'}
      </button>
    </form>
  )
}
