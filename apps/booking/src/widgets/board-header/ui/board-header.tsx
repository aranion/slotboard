import type { Board } from '@slotboard/contracts'
import { Avatar, Badge } from '@slotboard/ui'
import type { CSSProperties } from 'react'
import styles from './board-header.module.css'

export function BoardHeader({ board }: BoardHeaderProps) {
  const cover = board.coverType === 'gradient' ? board.coverValue : `url("${board.coverValue}")`

  return (
    <header className="overflow-hidden rounded-board bg-surface ring-1 ring-line">
      <div
        className={`${styles.cover} h-40 w-full bg-line`}
        style={{ '--board-cover': cover } as CSSProperties}
        aria-hidden="true"
      />

      <div
        className={
          board.headerLayout === 'expanded' ? 'space-y-5 p-8 sm:p-10' : 'space-y-4 p-6 sm:p-8'
        }
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <Badge variant="accent-solid">Открытая запись</Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {board.name}
            </h1>
            {board.description ? (
              <p className="max-w-2xl text-ink-muted">{board.description}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="neutral">Слотов: {board.slots.length}</Badge>
            <Badge variant="neutral">{board.timezone}</Badge>
          </div>
        </div>

        <div className="flex items-start gap-3 border-t border-line pt-4">
          <Avatar name={board.ownerName} src={board.ownerAvatarUrl ?? undefined} size="md" />
          <div>
            <p className="font-medium text-ink">{board.ownerName}</p>
            {board.ownerBio ? <p className="text-sm text-ink-muted">{board.ownerBio}</p> : null}
          </div>
        </div>
      </div>
    </header>
  )
}

export type BoardHeaderProps = {
  board: Board
}
