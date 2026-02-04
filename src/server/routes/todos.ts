import { Hono } from 'hono'
import { todoService } from '../services/todoService'
import type { CreateTodoInput, UpdateTodoInput } from '@/src/shared/types'

const todos = new Hono()

// GET /api/todos - Todo一覧取得
todos.get('/', (c) => {
  const todoList = todoService.findAll()
  const stats = todoService.getStats(todoList)
  return c.json({
    todos: todoList,
    ...stats,
  })
})

// GET /api/todos/:id - Todo詳細取得
todos.get('/:id', (c) => {
  const id = parseInt(c.req.param('id'), 10)
  if (isNaN(id)) {
    return c.json({ error: 'Invalid id' }, 400)
  }

  const todo = todoService.findById(id)
  if (!todo) {
    return c.json({ error: 'Todo not found' }, 404)
  }

  return c.json(todo)
})

// POST /api/todos - Todo作成
todos.post('/', async (c) => {
  try {
    const body = await c.req.json<CreateTodoInput>()

    if (!body.title || typeof body.title !== 'string' || body.title.trim().length === 0) {
      return c.json({ error: 'Title is required' }, 400)
    }

    if (body.title.length > 255) {
      return c.json({ error: 'Title must be 255 characters or less' }, 400)
    }

    const todo = todoService.create({ title: body.title.trim() })
    return c.json(todo, 201)
  } catch {
    return c.json({ error: 'Invalid request body' }, 400)
  }
})

// PUT /api/todos/:id - Todo更新
todos.put('/:id', async (c) => {
  const id = parseInt(c.req.param('id'), 10)
  if (isNaN(id)) {
    return c.json({ error: 'Invalid id' }, 400)
  }

  try {
    const body = await c.req.json<UpdateTodoInput>()
    const updates: UpdateTodoInput = {}

    if (body.title !== undefined) {
      if (typeof body.title !== 'string' || body.title.trim().length === 0) {
        return c.json({ error: 'Title must be a non-empty string' }, 400)
      }
      if (body.title.length > 255) {
        return c.json({ error: 'Title must be 255 characters or less' }, 400)
      }
      updates.title = body.title.trim()
    }

    if (body.completed !== undefined) {
      if (typeof body.completed !== 'boolean') {
        return c.json({ error: 'Completed must be a boolean' }, 400)
      }
      updates.completed = body.completed
    }

    const todo = todoService.update(id, updates)
    if (!todo) {
      return c.json({ error: 'Todo not found' }, 404)
    }

    return c.json(todo)
  } catch {
    return c.json({ error: 'Invalid request body' }, 400)
  }
})

// DELETE /api/todos/:id - Todo削除
todos.delete('/:id', (c) => {
  const id = parseInt(c.req.param('id'), 10)
  if (isNaN(id)) {
    return c.json({ error: 'Invalid id' }, 400)
  }

  const deleted = todoService.delete(id)
  if (!deleted) {
    return c.json({ error: 'Todo not found' }, 404)
  }

  return c.json({ success: true })
})

export default todos
