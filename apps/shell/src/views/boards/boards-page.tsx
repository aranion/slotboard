import { boards } from '@slotboard/fixtures'
import Link from 'next/link'
import { toBoardSummary } from '@/entities/board'
import { getBookingBaseUrl } from '@/shared'
import { BoardCatalog } from '@/widgets/board-catalog'

export function BoardsPage() {
  const boardSummaries = boards.map(toBoardSummary)

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12">
      <header className="space-y-3">
        <Link
          href="/"
          className="rounded-control text-sm font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          ← На главную
        </Link>
        <h1 className="text-4xl font-semibold tracking-tight text-ink">Каталог досок</h1>
        <p className="max-w-2xl text-lg text-ink-muted">
          Все публичные доски. Сортируйте по названию или новизне и выбирайте подходящую.
        </p>
      </header>

      <BoardCatalog
        boards={boardSummaries}
        bookingBaseUrl={getBookingBaseUrl()}
        sortable
        title="Все доски"
        description="Поиск по названию и сортировка по дате создания или алфавиту."
      />
    </main>
  )
}
