import { joinClassNames } from '../../lib/join-class-names'
import { avatarBaseClasses, avatarSizes } from './avatar.constants'

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Аватар'}
        className={joinClassNames(avatarBaseClasses, avatarSizes[size], 'object-cover', className)}
      />
    )
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={joinClassNames(
        avatarBaseClasses,
        avatarSizes[size],
        'bg-canvas text-ink-muted ring-1 ring-line',
        className
      )}
    >
      {initials(name)}
    </span>
  )
}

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
