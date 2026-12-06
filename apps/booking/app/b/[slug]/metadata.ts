import { findBoardBySlug } from '@slotboard/fixtures'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: BoardRouteProps): Promise<Metadata> {
  const { slug } = await params
  const board = findBoardBySlug(slug)

  if (!board) {
    return { title: 'Доска не найдена — Slotboard' }
  }

  const description = board.description ?? `Расписание доски «${board.name}».`

  return {
    title: `${board.name} — Slotboard`,
    description,
    openGraph: {
      title: board.name,
      description,
      type: 'website',
      locale: 'ru_RU',
      siteName: 'Slotboard'
    }
  }
}

export type BoardRouteProps = {
  params: Promise<{ slug: string }>
}
