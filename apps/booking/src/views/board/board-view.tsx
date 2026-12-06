import type { Board } from '@slotboard/contracts'
import type { CSSProperties } from 'react'
import { buildCalendarMonth } from '@/entities/slot'
import { BoardHeader } from '@/widgets/board-header'
import { CalendarWidget } from '@/widgets/calendar'

export function BoardView({ board }: BoardViewProps) {
  const calendar = buildCalendarMonth(board.slots, board.timezone)

  return (
    <div style={{ '--board-accent': board.accentColor } as CSSProperties}>
      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-12">
        <BoardHeader board={board} />
        <CalendarWidget
          days={calendar.days}
          monthLabel={calendar.monthLabel}
          startOffset={calendar.startOffset}
          timeZone={board.timezone}
        />
      </main>
    </div>
  )
}

export type BoardViewProps = {
  board: Board
}
