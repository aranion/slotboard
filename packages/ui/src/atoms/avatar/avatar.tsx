import { joinClassNames } from '../../lib/join-class-names'

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const base =
    'inline-flex shrink-0 items-center justify-center rounded-full font-medium select-none'

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Аватар'}
        className={joinClassNames(base, avatarSizes[size], 'object-cover', className)}
      />
    )
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={joinClassNames(
        base,
        avatarSizes[size],
        'bg-canvas text-ink-muted ring-1 ring-line',
        className
      )}
    >
      {initials(name)}
    </span>
  )
}

const avatarSizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-base'
} as const

/**
 * Возвращает инициалы из первых двух слов имени.
 */
function initials(name: string): string {
  return name
    .matchAll(/\S+/g)
    .take(2)
    .map(([word]) => [...(word ?? '')][0]?.toUpperCase() ?? '')
    .toArray()
    .join('')
}

export type AvatarProps = {
  name: string
  src?: string
  size?: keyof typeof avatarSizes
  className?: string
}
