import { joinClassNames } from '../../lib/join-class-names'

export function SlotCapacity({ booked, capacity, showLabel = true }: SlotCapacityProps) {
  const percent = capacity > 0 ? Math.min(Math.round((booked / capacity) * 100), 100) : 0
  const tone = capacityTone(booked, capacity)

  return (
    <div className="space-y-1">
      {showLabel ? (
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-muted">Записано</span>
          <span className="font-medium">
            {booked}/{capacity}
          </span>
        </div>
      ) : null}

      <div
        role="progressbar"
        aria-label={`Заполненность ${booked} из ${capacity}`}
        aria-valuenow={booked}
        aria-valuemin={0}
        aria-valuemax={capacity}
        className="h-1.5 w-full overflow-hidden rounded-full bg-line"
      >
        <div
          className={joinClassNames('h-full rounded-full', toneClasses[tone])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

const toneClasses = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger'
} as const

/**
 * Полно — danger; свободных мест ≤ 20% ёмкости — warning; иначе success.
 */
function capacityTone(booked: number, capacity: number): CapacityTone {
  const free = Math.max(capacity - booked, 0)
  if (capacity <= 0 || free === 0) return 'danger'
  return free / capacity <= 0.2 ? 'warning' : 'success'
}

export type CapacityTone = keyof typeof toneClasses

export type SlotCapacityProps = {
  booked: number
  capacity: number
  /** Показывать подпись `3/5` под полосой. */
  showLabel?: boolean
}
