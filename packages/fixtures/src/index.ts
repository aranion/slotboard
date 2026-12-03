import type { Board } from '@slotboard/contracts'
import { boardsSeedSchema } from '@slotboard/contracts'
import boardsJson from './boards.json'

const seed = boardsSeedSchema.parse(boardsJson)

export const boards: readonly Board[] = seed.boards

/**
 * Возвращает доску по публичному slug или `undefined`, если её нет.
 */
export function findBoardBySlug(slug: string): Board | undefined {
  return boards.find((board) => board.slug === slug)
}
