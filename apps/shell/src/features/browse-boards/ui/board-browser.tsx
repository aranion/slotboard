'use client'

import type { BoardSummary } from '@slotboard/contracts'
import { Input } from '@slotboard/ui'
import { useState } from 'react'
import { BoardCard } from '@/entities/board'
import type { BoardSort } from '../lib/sort-boards'
import { sortBoards } from '../lib/sort-boards'

export function BoardBrowser({ boards, bookingBaseUrl, sortable = false }: BoardBrowserProps) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<BoardSort>('newest')

  const normalizedQuery = query.trim().toLocaleLowerCase('ru')
  const filteredBoards = normalizedQuery
    ? boards.filter((board) => board.name.toLocaleLowerCase('ru').includes(normalizedQuery))
    : boards
  const visibleBoards = sortable ? sortBoards(filteredBoards, sort) : filteredBoards

  const countLabel =
    visibleBoards.length === 0
      ? boards.length === 0
        ? 'Пока нет досок'
        : 'Ничего не найдено'
      : normalizedQuery
        ? `Найдено: ${visibleBoards.length}`
        : `Всего: ${visibleBoards.length}`

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="max-w-md flex-1">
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

        {sortable ? (
          <div className="sm:w-56">
            <label htmlFor="board-sort" className="mb-1 block text-xs font-medium text-ink-muted">
              Сортировка
            </label>
            <select
              id="board-sort"
              value={sort}
              onChange={(event) => {
                setSort(event.currentTarget.value === 'name' ? 'name' : 'newest')
              }}
              className="h-10 w-full rounded-control bg-surface px-3 text-sm text-ink ring-1 ring-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <option value="newest">Сначала новые</option>
              <option value="name">По названию</option>
            </select>
          </div>
        ) : null}
      </div>

      <p className="text-sm text-ink-muted" aria-live="polite">
        {countLabel}
      </p>

      {boards.length === 0 ? (
        <EmptyState
          title="Пока нет публичных досок"
          description="Загляните позже — менеджеры ещё не создали доски."
        />
      ) : visibleBoards.length === 0 ? (
        <EmptyState
          title={`По запросу «${query.trim()}» ничего нет`}
          description="Попробуйте другое название."
        />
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

function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-card bg-surface p-8 text-center ring-1 ring-line">
      <p className="text-ink">{title}</p>
      <p className="mt-1 text-sm text-ink-muted">{description}</p>
    </div>
  )
}

export type BoardBrowserProps = {
  boards: readonly BoardSummary[]
  /** Базовый адрес зоны booking без завершающего слэша. */
  bookingBaseUrl: string
  /** Показывать выбор сортировки. */
  sortable?: boolean
}

export type EmptyStateProps = {
  title: string
  description: string
}
