import type { DayCellState } from '../../molecules'
import { DayCell } from '../../molecules'

export function CalendarGrid({
  days,
  startOffset = 0,
  label = 'Календарь',
  onSelectDay
}: CalendarGridProps) {
  const offset = Math.min(Math.max(startOffset, 0), 6)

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
              day={day.date}
              state={day.state}
              freeCount={day.freeCount}
              isToday={day.isToday}
              isSelected={day.isSelected}
              hasMyBooking={day.hasMyBooking}
              onClick={onSelectDay ? () => onSelectDay(day.date) : undefined}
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
