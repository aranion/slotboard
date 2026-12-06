import type { Slot } from '@slotboard/contracts'
import { eachDayOfInterval, endOfMonth, format, getDay, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'
import { formatInTimeZone } from 'date-fns-tz'
import { groupSlotsByDay } from './slot-time'

/**
 * Строит дни месяца в таймзоне доски и раскладывает по ним слоты.
 */
export function buildCalendarMonth(slots: readonly Slot[], timeZone: string): CalendarMonthData {
  const firstSlot = slots[0]
  const monthKey = firstSlot
    ? formatInTimeZone(firstSlot.startsAt, timeZone, 'yyyy-MM')
    : formatInTimeZone(new Date(), timeZone, 'yyyy-MM')
  const monthStart = parseISO(`${monthKey}-01`)
  const monthEnd = endOfMonth(monthStart)
  const groups = new Map(groupSlotsByDay(slots, timeZone).map((day) => [day.date, day.slots]))
  const todayKey = formatInTimeZone(new Date(), timeZone, 'yyyy-MM-dd')
  const monthLabel = format(monthStart, 'LLLL yyyy', { locale: ru })

  return {
    monthLabel: monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1),
    startOffset: (getDay(monthStart) + 6) % 7,
    days: eachDayOfInterval({ start: monthStart, end: monthEnd }).map((day) => {
      const dateKey = format(day, 'yyyy-MM-dd')
      const daySlots = groups.get(dateKey) ?? []
      const freeCount = daySlots.reduce(
        (total, slot) => total + Math.max(slot.capacity - slot.bookedCount, 0),
        0
      )
      const state: CalendarDayState =
        daySlots.length === 0 ? 'empty' : freeCount === 0 ? 'full' : 'free'

      return {
        date: day.getDate(),
        dateKey,
        slots: daySlots,
        state,
        freeCount: state === 'free' ? freeCount : undefined,
        isToday: dateKey === todayKey
      }
    })
  }
}

export type CalendarDayState = 'empty' | 'free' | 'full'

export type CalendarDayData = {
  date: number
  dateKey: string
  slots: Slot[]
  state: CalendarDayState
  freeCount?: number
  isToday: boolean
}

export type CalendarMonthData = {
  monthLabel: string
  startOffset: number
  days: CalendarDayData[]
}
