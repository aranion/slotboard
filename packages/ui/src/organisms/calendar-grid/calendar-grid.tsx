'use client'

import type { KeyboardEvent } from 'react'
import { useRef, useState } from 'react'
import type { DayCellState } from '../../molecules'
import { DayCell } from '../../molecules'

export function CalendarGrid({
  days,
  startOffset = 0,
  label = 'Календарь',
  onSelectDay
}: CalendarGridProps) {
  const offset = Math.min(Math.max(startOffset, 0), 6)
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      days.findIndex((day) => day.isSelected),
      0
    )
  )

  const currentIndex = days.length === 0 ? 0 : Math.min(activeIndex, days.length - 1)

  const moveTo = (next: number) => {
    if (days.length === 0) return
    const clamped = Math.min(Math.max(next, 0), days.length - 1)
    setActiveIndex(clamped)
    buttonRefs.current[clamped]?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      ArrowDown: index + 7,
      ArrowUp: index - 7,
      Home: 0,
      End: days.length - 1
    }

    const next = keys[event.key]
    if (next === undefined) return

    event.preventDefault()
    moveTo(next)
  }

  return (
    <section aria-label={label} className="space-y-2">
      <div className="grid grid-cols-7 gap-1" aria-hidden="true">
        {weekdays.map((weekday) => (
          <span key={weekday} className="pb-1 text-center text-xs font-medium text-ink-muted">
            {weekday}
          </span>
        ))}
      </div>

      {days.length === 0 ? (
        <p className="rounded-card bg-canvas p-6 text-center text-sm text-ink-muted">
          В этом месяце нет дней
        </p>
      ) : (
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => (
            <DayCell
              key={day.date}
              ref={(node) => {
                buttonRefs.current[index] = node
              }}
              day={day.date}
              state={day.state}
              freeCount={day.freeCount}
              isToday={day.isToday}
              isSelected={day.isSelected}
              hasMyBooking={day.hasMyBooking}
              tabIndex={index === currentIndex ? 0 : -1}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onClick={() => {
                setActiveIndex(index)
                onSelectDay?.(day.date)
              }}
              style={index === 0 && offset > 0 ? { gridColumnStart: offset + 1 } : undefined}
            />
          ))}
        </div>
      )}
    </section>
  )
}

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'] as const

export type CalendarDay = {
  /** Число месяца. */
  date: number
  state?: DayCellState
  freeCount?: number
  isToday?: boolean
  isSelected?: boolean
  hasMyBooking?: boolean
}

export type CalendarGridProps = {
  days: CalendarDay[]
  /** Сколько пустых ячеек до первого дня (смещение месяца). */
  startOffset?: number
  label?: string
  onSelectDay?: (date: number) => void
}
