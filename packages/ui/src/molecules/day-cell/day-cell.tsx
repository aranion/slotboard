import type { CSSProperties, KeyboardEventHandler, Ref } from 'react'
import { joinClassNames } from '../../lib/join-class-names'

export function DayCell({
  day,
  state = 'free',
  freeCount,
  isToday = false,
  isSelected = false,
  hasMyBooking = false,
  onClick,
  onKeyDown,
  style,
  ref,
  tabIndex
}: DayCellProps) {
  const accessibilityLabel = describeDay(day, state, freeCount, isToday, hasMyBooking)

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onKeyDown={onKeyDown}
      style={style}
      tabIndex={tabIndex}
      aria-label={accessibilityLabel}
      aria-pressed={isSelected}
      aria-current={isToday ? 'date' : undefined}
      className={joinClassNames(
        'relative flex h-16 w-full flex-col items-center justify-center gap-1 rounded-control text-sm transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        isSelected
          ? 'bg-accent text-accent-ink'
          : 'bg-surface text-ink ring-1 ring-line hover:bg-canvas',
        state === 'empty' && !isSelected && 'text-ink-muted',
        isToday && !isSelected && 'ring-2 ring-accent'
      )}
    >
      <span className="font-medium">{day}</span>

      {state === 'full' ? (
        <span
          className={joinClassNames('text-[10px]', isSelected ? 'text-accent-ink' : 'text-danger')}
        >
          полно
        </span>
      ) : null}

      {state === 'free' && typeof freeCount === 'number' ? (
        <span
          className={joinClassNames(
            'text-[10px]',
            isSelected ? 'text-accent-ink' : 'text-ink-muted'
          )}
        >
          {freeCount} мест
        </span>
      ) : null}

      {hasMyBooking ? (
        <span
          aria-hidden="true"
          className={joinClassNames(
            'absolute right-1.5 top-1.5 size-1.5 rounded-full',
            isSelected ? 'bg-accent-ink' : 'bg-accent'
          )}
        />
      ) : null}
    </button>
  )
}

export type DayCellState = 'empty' | 'free' | 'full'

/**
 * Формирует доступное описание дня для скринридеров.
 */
function describeDay(
  day: number,
  state: DayCellState,
  freeCount: number | undefined,
  isToday: boolean,
  hasMyBooking: boolean
): string {
  const parts = [String(day)]

  if (state === 'full') {
    parts.push('мест нет')
  } else if (state === 'free' && typeof freeCount === 'number') {
    parts.push(`свободных мест: ${freeCount}`)
  } else {
    parts.push('нет слотов')
  }

  if (isToday) parts.push('сегодня')
  if (hasMyBooking) parts.push('есть моя запись')

  return parts.join(', ')
}

export type DayCellProps = {
  day: number
  /** Нет слотов — нейтрально, есть свободные — акцент, всё занято — «полно». */
  state?: DayCellState
  /** Сколько свободных мест, показывается в состоянии `free`. */
  freeCount?: number
  isToday?: boolean
  isSelected?: boolean
  /** Точка-маркер «есть моя запись». */
  hasMyBooking?: boolean
  onClick?: () => void
  onKeyDown?: KeyboardEventHandler<HTMLButtonElement>
  /** Позволяет сдвинуть ячейку в сетке (например, первый день месяца). */
  style?: CSSProperties
  ref?: Ref<HTMLButtonElement>
  /** Roving tabindex: 0 у активного дня, -1 у остальных. */
  tabIndex?: number
}
