import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { serveStatic } from 'hono/bun'
import todos from './routes/todos'

const app = new Hono()

// ミドルウェア
app.use('*', logger())
app.use('/api/*', cors())

// APIルート
app.route('/api/todos', todos)

// 静的ファイル配信（本番用）
app.use('/*', serveStatic({ root: './dist/client' }))

// SPA フォールバック
app.get('*', serveStatic({ path: './dist/client/index.html' }))

const port = process.env.PORT || 3000

export default {
  port,
  fetch: app.fetch,
}
