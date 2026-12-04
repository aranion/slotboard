import type { BoardSummary } from '@slotboard/contracts'
import { Badge } from '@slotboard/ui'
import { BoardBrowser } from '@/features/browse-boards'

export function BoardCatalog({
  boards,
  bookingBaseUrl,
  sortable = false,
  title = 'Доски',
  description = 'Выберите доску и посмотрите свободные слоты.'
}: BoardCatalogProps) {
  return (
    <section aria-labelledby="boards-title" className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="boards-title" className="text-2xl font-semibold text-ink">
            {title}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">{description}</p>
        </div>
        <Badge variant="neutral">{boards.length} всего</Badge>
      </header>

      <BoardBrowser boards={boards} bookingBaseUrl={bookingBaseUrl} sortable={sortable} />
    </section>
  )
}

export type BoardCatalogProps = {
  boards: readonly BoardSummary[]
  bookingBaseUrl: string
  /** Показывать выбор сортировки. */
  sortable?: boolean
  title?: string
  description?: string
}
