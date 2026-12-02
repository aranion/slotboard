import type { ComponentPropsWithRef } from 'react'
import { joinClassNames } from '../../lib/join-class-names'

export function Input({ className, type = 'text', ...rest }: InputProps) {
  return (
    <input
      type={type}
      className={joinClassNames(
        'h-10 w-full rounded-control bg-surface px-3 text-sm text-ink ring-1 ring-line',
        'placeholder:text-ink-muted',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'disabled:cursor-not-allowed disabled:opacity-60',
        'aria-invalid:ring-danger',
        className
      )}
      {...rest}
    />
  )
}

export type InputProps = ComponentPropsWithRef<'input'>
