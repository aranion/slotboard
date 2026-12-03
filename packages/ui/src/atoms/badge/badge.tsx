import type { ComponentPropsWithRef } from 'react'
import { joinClassNames } from '../../lib/join-class-names'
import { badgeVariants } from './badge.constants'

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

export type BadgeProps = ComponentPropsWithRef<'span'> & {
  variant?: keyof typeof badgeVariants
}
