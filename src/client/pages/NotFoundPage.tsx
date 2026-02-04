interface NotFoundPageProps {
  navigate: (path: string) => void
}

export function NotFoundPage({ navigate }: NotFoundPageProps) {
  return (
    <div className="container text-center" style={{ padding: '40px' }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>404</h1>
      <p className="mb-20">ページが見つかりません</p>
      <a onClick={() => navigate('/')}>ホームに戻る</a>
    </div>
  )
}
