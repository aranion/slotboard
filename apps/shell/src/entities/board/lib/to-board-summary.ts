import type { Board, BoardSummary } from '@slotboard/contracts'

/**
 * Отбрасывает слоты доски и добавляет их количество для карточки каталога.
 */
export function toBoardSummary(board: Board): BoardSummary {
  const { slots, ...summary } = board
  return { ...summary, slotCount: slots.length }
}
