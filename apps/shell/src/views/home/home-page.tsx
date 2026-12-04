import { boards } from '@slotboard/fixtures'
import { toBoardSummary } from '@/entities/board'
import { getBookingBaseUrl } from '@/shared'
import { BoardCatalog } from '@/widgets/board-catalog'
import { HomeHero } from '@/widgets/home-hero'

export function HomePage() {
  const boardSummaries = boards.map(toBoardSummary)
  const slotCount = boards.reduce((total, board) => total + board.slots.length, 0)

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-12">
      <HomeHero boardCount={boardSummaries.length} slotCount={slotCount} />
      <BoardCatalog boards={boardSummaries} bookingBaseUrl={getBookingBaseUrl()} />
    </main>
  )
}
