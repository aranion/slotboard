import type { BoardSummary } from '@slotboard/contracts'

/**
 * Сортирует доски по названию или дате создания (сначала новые).
 */
export function sortBoards(boards: readonly BoardSummary[], sort: BoardSort): BoardSummary[] {
  return [...boards].sort((left, right) => {
    if (sort === 'newest') {
      const byDate = new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
      if (byDate !== 0) return byDate
    }

    return left.name.localeCompare(right.name, 'ru')
  })
}

export type BoardSort = 'name' | 'newest'
