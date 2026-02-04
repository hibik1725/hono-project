import { eq } from 'drizzle-orm'
import { db, schema } from '@/db'
import type { Todo, CreateTodoInput, UpdateTodoInput } from '@/src/shared/types'

export const todoService = {
  findAll(): Todo[] {
    const todos = db.select().from(schema.todos).all()
    return todos.map(this.serialize)
  },

  findById(id: number): Todo | undefined {
    const todo = db.select().from(schema.todos).where(eq(schema.todos.id, id)).get()
    return todo ? this.serialize(todo) : undefined
  },

  create(input: CreateTodoInput): Todo {
    const now = new Date()
    const result = db
      .insert(schema.todos)
      .values({
        title: input.title,
        completed: false,
        createdAt: now,
        updatedAt: now,
      })
      .returning()
      .get()
    return this.serialize(result)
  },

  update(id: number, input: UpdateTodoInput): Todo | undefined {
    const existing = db.select().from(schema.todos).where(eq(schema.todos.id, id)).get()
    if (!existing) return undefined

    const result = db
      .update(schema.todos)
      .set({
        ...input,
        updatedAt: new Date(),
      })
      .where(eq(schema.todos.id, id))
      .returning()
      .get()
    return this.serialize(result)
  },

  delete(id: number): boolean {
    const existing = db.select().from(schema.todos).where(eq(schema.todos.id, id)).get()
    if (!existing) return false

    db.delete(schema.todos).where(eq(schema.todos.id, id)).run()
    return true
  },

  // DBの型をAPIの型に変換
  serialize(todo: typeof schema.todos.$inferSelect): Todo {
    return {
      id: todo.id,
      title: todo.title,
      completed: todo.completed,
      createdAt: todo.createdAt.toISOString(),
      updatedAt: todo.updatedAt.toISOString(),
    }
  },

  // 統計情報
  getStats(todos: Todo[]) {
    return {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length,
    }
  },
}
