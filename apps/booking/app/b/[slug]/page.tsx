import { findBoardBySlug } from '@slotboard/fixtures'
import { notFound } from 'next/navigation'
import { BoardView } from '@/views/board'
import type { BoardRouteProps } from './metadata'

export { generateMetadata } from './metadata'

export default async function Page({ params }: BoardRouteProps) {
  const { slug } = await params
  const board = findBoardBySlug(slug)

  if (!board) {
    notFound()
  }

  return <BoardView board={board} />
}
