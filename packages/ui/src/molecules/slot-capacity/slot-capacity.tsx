import type { CSSProperties } from 'react'
import { joinClassNames } from '../../lib/join-class-names'
import { toneClasses } from './slot-capacity.constants'
import styles from './slot-capacity.module.css'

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
          className={joinClassNames(styles.bar, toneClasses[tone])}
          style={{ '--slot-progress': `${percent}%` } as CSSProperties}
        />
      </div>
    </div>
  )
}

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
