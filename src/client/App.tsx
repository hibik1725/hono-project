import { useState, useEffect } from 'react'
import { HomePage } from './pages/HomePage'
import { TodosPage } from './pages/TodosPage'
import { TodoDetailPage } from './pages/TodoDetailPage'
import { NotFoundPage } from './pages/NotFoundPage'

type Route =
  | { page: 'home' }
  | { page: 'todos' }
  | { page: 'todoDetail'; id: number }
  | { page: 'notFound' }

function parseRoute(path: string): Route {
  if (path === '/' || path === '') {
    return { page: 'home' }
  }
  if (path === '/todos') {
    return { page: 'todos' }
  }
  const todoMatch = path.match(/^\/todos\/(\d+)$/)
  if (todoMatch) {
    return { page: 'todoDetail', id: parseInt(todoMatch[1]!, 10) }
  }
  return { page: 'notFound' }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() =>
    parseRoute(window.location.pathname)
  )

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (path: string) => {
    window.history.pushState({}, '', path)
    setRoute(parseRoute(path))
  }

  switch (route.page) {
    case 'home':
      return <HomePage navigate={navigate} />
    case 'todos':
      return <TodosPage navigate={navigate} />
    case 'todoDetail':
      return <TodoDetailPage id={route.id} navigate={navigate} />
    case 'notFound':
      return <NotFoundPage navigate={navigate} />
  }
}
