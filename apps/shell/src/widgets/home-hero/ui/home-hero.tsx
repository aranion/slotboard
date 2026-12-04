import { Badge } from '@slotboard/ui'
import Link from 'next/link'

export function HomeHero({ boardCount, slotCount }: HomeHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-board bg-surface p-8 ring-1 ring-line sm:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative max-w-2xl">
        <Badge variant="accent">Публичные доски</Badge>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Записывайтесь на удобное время
        </h1>

        <p className="mt-4 text-lg text-ink-muted">
          Календарь со свободными слотами. Без переписки и звонков: выбираете день, слот и
          оставляете запись.
        </p>

        <Link
          href="/boards"
          className="mt-6 inline-flex rounded-control text-sm font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Смотреть все доски →
        </Link>

        <dl className="mt-8 flex flex-wrap gap-8">
          <div>
            <dt className="text-sm text-ink-muted">Досок</dt>
            <dd className="text-2xl font-semibold text-ink">{boardCount}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-muted">Слотов</dt>
            <dd className="text-2xl font-semibold text-ink">{slotCount}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export type HomeHeroProps = {
  boardCount: number
  slotCount: number
}
