import type { Slot } from '@slotboard/contracts'
import { ru } from 'date-fns/locale'
import { formatInTimeZone } from 'date-fns-tz'

/**
 * Группирует слоты по календарному дню в таймзоне доски.
 */
export function groupSlotsByDay(slots: readonly Slot[], timeZone: string): SlotDay[] {
  const groups = new Map<string, Slot[]>()

  for (const slot of slots) {
    const date = formatInTimeZone(slot.startsAt, timeZone, 'yyyy-MM-dd')
    const daySlots = groups.get(date)

    if (daySlots) {
      daySlots.push(slot)
    } else {
      groups.set(date, [slot])
    }
  }

  return [...groups.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([date, daySlots]) => ({
      date,
      slots: [...daySlots].sort((left, right) => left.startsAt.localeCompare(right.startsAt))
    }))
}

/**
 * Форматирует дату дня в таймзоне доски.
 */
export function formatSlotDay(startsAt: string, timeZone: string): string {
  return formatInTimeZone(startsAt, timeZone, 'd MMMM, EEEE', { locale: ru })
}

/**
 * Форматирует интервал слота в таймзоне доски.
 */
export function formatSlotTime(startsAt: string, endsAt: string, timeZone: string): string {
  const start = formatInTimeZone(startsAt, timeZone, 'HH:mm')
  const end = formatInTimeZone(endsAt, timeZone, 'HH:mm')
  return `${start}–${end}`
}

export type SlotDay = {
  date: string
  slots: Slot[]
}
