import type { Board } from '@slotboard/contracts'
import type { CSSProperties } from 'react'
import { BoardHeader } from '@/widgets/board-header'
import { SlotList } from '@/widgets/slot-list'

export function BoardView({ board }: BoardViewProps) {
  return (
    <div style={{ '--board-accent': board.accentColor } as CSSProperties}>
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 py-12">
        <BoardHeader board={board} />

        <section aria-labelledby="schedule-title" className="space-y-4">
          <div>
            <h2 id="schedule-title" className="text-2xl font-semibold text-ink">
              Расписание
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Время указано в таймзоне доски: {board.timezone}.
            </p>
          </div>

          <SlotList slots={board.slots} timeZone={board.timezone} />
        </section>
      </main>
    </div>
  )
}

export type BoardViewProps = {
  board: Board
}
