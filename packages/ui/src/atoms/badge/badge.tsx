import type { ComponentPropsWithRef } from 'react'
import { joinClassNames } from '../../lib/join-class-names'

export function Badge({ variant = 'neutral', className, ...rest }: BadgeProps) {
  return (
    <span
      className={joinClassNames(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        badgeVariants[variant],
        className
      )}
      {...rest}
    />
  )
}

const badgeVariants = {
  neutral: 'bg-canvas text-ink-muted ring-1 ring-line',
  accent: 'bg-accent/10 text-accent',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger'
} as const

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  variant?: keyof typeof badgeVariants
}
