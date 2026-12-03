import type { ComponentPropsWithRef } from 'react'
import { joinClassNames } from '../../lib/join-class-names'
import { Spinner } from '../spinner'
import { buttonSizes, buttonVariants } from './button.constants'

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={joinClassNames(
        'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'disabled:cursor-not-allowed disabled:opacity-60',
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
    >
      {loading ? <Spinner size="sm" /> : null}
      {children}
    </button>
  )
}

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  /** Визуальный стиль кнопки. */
  variant?: ButtonVariant
  /** Высота и горизонтальные отступы. */
  size?: ButtonSize
  /** Показывает спиннер и блокирует нажатия. */
  loading?: boolean
}

export type ButtonVariant = keyof typeof buttonVariants
export type ButtonSize = keyof typeof buttonSizes
