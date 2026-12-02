'use client'

import { useState } from 'react'
import { Button } from '../../atoms'
import { SlotCapacity } from '../../molecules'

export function SlotCard({
  title,
  startTime,
  endTime,
  description,
  booked,
  capacity,
  action = 'book',
  onAction,
  defaultExpanded = false
}: SlotCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded)
  const isFull = booked >= capacity

  return (
    <article className="space-y-3 rounded-card bg-surface p-4 ring-1 ring-line">
      <header className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-ink-muted">
            {startTime}–{endTime}
          </p>
          <h3 className="text-base font-semibold text-ink">{title}</h3>
        </div>
        {isFull ? (
          <span className="shrink-0 rounded-full bg-danger/10 px-2.5 py-0.5 text-xs font-medium text-danger">
            полно
          </span>
        ) : null}
      </header>

      {description ? (
        <div className="space-y-1">
          <p
            className={expanded ? 'text-sm text-ink-muted' : 'line-clamp-2 text-sm text-ink-muted'}
          >
            {description}
          </p>
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="rounded-control text-xs font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {expanded ? 'Свернуть' : 'Подробнее'}
          </button>
        </div>
      ) : null}

      <SlotCapacity booked={booked} capacity={capacity} />

      <Button
        variant={action === 'book' ? 'primary' : 'secondary'}
        disabled={action === 'full'}
        loading={action === 'loading'}
        onClick={onAction}
        className="w-full"
      >
        {actionLabels[action]}
      </Button>
    </article>
  )
}

const actionLabels = {
  book: 'Записаться',
  cancel: 'Отписаться',
  full: 'Мест нет',
  loading: 'Записываем…'
} as const

export type SlotCardAction = keyof typeof actionLabels

export type SlotCardProps = {
  title: string
  /** Время начала в формате `14:00`. */
  startTime: string
  endTime: string
  description?: string
  booked: number
  capacity: number
  action?: SlotCardAction
  onAction?: () => void
  defaultExpanded?: boolean
}
