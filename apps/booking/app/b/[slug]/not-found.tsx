import Link from 'next/link'

export default function BoardNotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-start justify-center gap-4 px-6 py-12">
      <p className="text-sm font-medium text-danger">404</p>
      <h1 className="text-3xl font-semibold text-ink">Доска не найдена</h1>
      <p className="text-ink-muted">
        Возможно, ссылка устарела или доску архивировали. Проверьте адрес или вернитесь на главную.
      </p>
      <Link
        href="/"
        className="rounded-control text-sm font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        На главную
      </Link>
    </main>
  )
}
