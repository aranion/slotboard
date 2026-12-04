'use client'

import type { BoardSummary } from '@slotboard/contracts'
import { Input } from '@slotboard/ui'
import { useState } from 'react'
import { BoardCard } from '@/entities/board'

export function BoardSearch({ boards, bookingBaseUrl }: BoardSearchProps) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase('ru')
  const visibleBoards = normalizedQuery
    ? boards.filter((board) => board.name.toLocaleLowerCase('ru').includes(normalizedQuery))
    : boards

  return (
    <div className="space-y-6">
      <div className="max-w-md">
        <label htmlFor="board-search" className="sr-only">
          Поиск доски по названию
        </label>
        <Input
          id="board-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Найти доску по названию"
          autoComplete="off"
        />
      </div>

      <p className="text-sm text-ink-muted" aria-live="polite">
        {visibleBoards.length === 0 ? 'Ничего не найдено' : `Найдено: ${visibleBoards.length}`}
      </p>

      {visibleBoards.length === 0 ? (
        <div className="rounded-card bg-surface p-8 text-center ring-1 ring-line">
          <p className="text-ink">По запросу «{query.trim()}» ничего нет.</p>
          <p className="mt-1 text-sm text-ink-muted">Попробуйте другое название.</p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBoards.map((board) => (
            <li key={board.id}>
              <BoardCard board={board} href={`${bookingBaseUrl}/b/${board.slug}`} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export type BoardSearchProps = {
  boards: readonly BoardSummary[]
  /** Базовый адрес зоны booking без завершающего слэша. */
  bookingBaseUrl: string
}
