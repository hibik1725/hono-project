import type { PageProps } from '../_router'

export default function NotFoundPage({ navigate }: PageProps) {
  return (
    <div className="max-w-xl mx-auto p-10 text-center">
      <h1 className="text-5xl mb-5 text-slate-800 font-bold">404</h1>
      <p className="mb-5">ページが見つかりません</p>
      <a
        onClick={() => navigate('/')}
        className="text-blue-500 cursor-pointer hover:underline"
      >
        ホームに戻る
      </a>
    </div>
  )
}
