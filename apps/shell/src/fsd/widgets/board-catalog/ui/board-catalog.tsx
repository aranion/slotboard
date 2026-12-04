import type { BoardSummary } from '@slotboard/contracts'
import { Badge } from '@slotboard/ui'
import { BoardSearch } from '@/features/search-boards'

export function BoardCatalog({ boards, bookingBaseUrl }: BoardCatalogProps) {
  return (
    <section aria-labelledby="boards-title" className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="boards-title" className="text-2xl font-semibold text-ink">
            Доски
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Выберите доску и посмотрите свободные слоты.
          </p>
        </div>
        <Badge variant="neutral">{boards.length} всего</Badge>
      </header>

      <BoardSearch boards={boards} bookingBaseUrl={bookingBaseUrl} />
    </section>
  )
}

export type BoardCatalogProps = {
  boards: readonly BoardSummary[]
  bookingBaseUrl: string
}
