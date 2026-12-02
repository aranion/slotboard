import { joinClassNames } from '../../lib/join-class-names'

/**
 * Индикатор загрузки. Декоративный: озвучивание состояния — задача родителя
 * (`aria-busy` у кнопки, `role="status"` у блока).
 */
export function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={joinClassNames('animate-spin', spinnerSizes[size], className)}
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
    </svg>
  )
}

const spinnerSizes = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6'
} as const

export type SpinnerProps = {
  /** Размер индикатора. */
  size?: keyof typeof spinnerSizes
  className?: string
}
