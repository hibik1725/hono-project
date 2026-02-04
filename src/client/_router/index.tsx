import { useState, useEffect, ComponentType } from 'react'

export interface PageProps {
  navigate: (path: string) => void
  params: Record<string, string>
}

interface Route {
  pattern: RegExp
  paramNames: string[]
  component: ComponentType<PageProps>
}

// Viteのglob importでページを読み込む
const pageModules = import.meta.glob<{ default: ComponentType<PageProps> }>(
  '../pages/**/[!_]*.tsx',
  { eager: true }
)

// ファイルパスをURLパターンに変換
function filePathToRoute(filePath: string): { pattern: RegExp; paramNames: string[] } {
  // ../pages/index.tsx -> /
  // ../pages/todos/index.tsx -> /todos
  // ../pages/todos/[id].tsx -> /todos/:id
  // ../pages/404.tsx -> 特別扱い

  let routePath = filePath
    .replace('../pages', '')
    .replace(/\.tsx$/, '')
    .replace(/\/index$/, '')
    || '/'

  const paramNames: string[] = []

  // [param] を :param に変換し、パラメータ名を抽出
  routePath = routePath.replace(/\[([^\]]+)\]/g, (_, paramName) => {
    paramNames.push(paramName)
    return '([^/]+)'
  })

  // 正規表現パターンを作成
  const pattern = new RegExp(`^${routePath}$`)

  return { pattern, paramNames }
}

// ルートを構築
const routes: Route[] = []
let notFoundComponent: ComponentType<PageProps> | null = null

for (const [filePath, module] of Object.entries(pageModules)) {
  // _プレフィックスのディレクトリは除外（globで既に除外済みだが念のため）
  if (filePath.includes('/_')) continue

  // 404ページは特別扱い
  if (filePath.endsWith('/404.tsx')) {
    notFoundComponent = module.default
    continue
  }

  const { pattern, paramNames } = filePathToRoute(filePath)
  routes.push({
    pattern,
    paramNames,
    component: module.default,
  })
}

// より具体的なルートを先にマッチさせるためソート
routes.sort((a, b) => {
  // パラメータが少ないルートを優先
  return a.paramNames.length - b.paramNames.length
})

// パスをマッチしてコンポーネントとパラメータを返す
function matchRoute(path: string): { component: ComponentType<PageProps>; params: Record<string, string> } | null {
  for (const route of routes) {
    const match = path.match(route.pattern)
    if (match) {
      const params: Record<string, string> = {}
      route.paramNames.forEach((name, index) => {
        params[name] = match[index + 1]!
      })
      return { component: route.component, params }
    }
  }
  return null
}

export function Router() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (newPath: string) => {
    window.history.pushState({}, '', newPath)
    setPath(newPath)
  }

  const matched = matchRoute(path)

  if (matched) {
    const { component: Component, params } = matched
    return <Component navigate={navigate} params={params} />
  }

  // 404ページ
  if (notFoundComponent) {
    const NotFound = notFoundComponent
    return <NotFound navigate={navigate} params={{}} />
  }

  return <div>Page not found</div>
}

// Link コンポーネント
interface LinkProps {
  href: string
  children: React.ReactNode
  className?: string
}

export function Link({ href, children, className }: LinkProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.history.pushState({}, '', href)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
