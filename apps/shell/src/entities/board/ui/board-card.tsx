import type { BoardSummary } from '@slotboard/contracts'
import { Avatar, Badge } from '@slotboard/ui'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { formatSlotCount } from '../lib/format-slot-count'
import styles from './board-card.module.css'

export function BoardCard({ board, href }: BoardCardProps) {
  const cover = board.coverType === 'gradient' ? board.coverValue : `url("${board.coverValue}")`

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card bg-surface ring-1 ring-line">
      <div
        className={`${styles.cover} h-24 w-full bg-line`}
        style={{ '--board-cover': cover } as CSSProperties}
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-ink">{board.name}</h3>
          <Badge variant={board.slotCount > 0 ? 'accent' : 'neutral'}>
            {formatSlotCount(board.slotCount)}
          </Badge>
        </div>

        {board.description ? (
          <p className="line-clamp-3 text-sm text-ink-muted">{board.description}</p>
        ) : null}

        <div className="mt-auto flex items-center gap-2 pt-2">
          <Avatar name={board.ownerName} src={board.ownerAvatarUrl ?? undefined} size="sm" />
          <span className="text-sm text-ink-muted">{board.ownerName}</span>
        </div>

        <Link
          href={href}
          className="rounded-control text-sm font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Открыть доску
        </Link>
      </div>
    </article>
  )
}

export type BoardCardProps = {
  board: BoardSummary
  /** Абсолютный адрес публичной доски в зоне booking. */
  href: string
}
