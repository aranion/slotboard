'use client'

import { CalendarGrid } from '@slotboard/ui'
import { useState } from 'react'
import type { CalendarDayData } from '@/entities/slot'
import { SlotList } from '@/entities/slot'

export function CalendarWidget({ days, monthLabel, startOffset, timeZone }: CalendarWidgetProps) {
  const [selectedDate, setSelectedDate] = useState(() => {
    const todayWithSlots = days.find((day) => day.isToday && day.slots.length > 0)
    const firstWithSlots = days.find((day) => day.slots.length > 0)
    return todayWithSlots?.date ?? firstWithSlots?.date ?? days[0]?.date ?? 1
  })

  const selectedDay = days.find((day) => day.date === selectedDate) ?? days[0]
  const calendarDays = days.map(({ date, state, freeCount, isToday }) => ({
    date,
    state,
    freeCount,
    isToday,
    isSelected: date === selectedDate
  }))

  return (
    <section aria-labelledby="calendar-title" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="calendar-title" className="text-2xl font-semibold text-ink">
          Расписание
        </h2>
        <p className="text-sm font-medium text-ink-muted">{monthLabel}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <CalendarGrid
          days={calendarDays}
          startOffset={startOffset}
          label={`Календарь, ${monthLabel}`}
          onSelectDay={setSelectedDate}
        />

        {selectedDay ? (
          <SlotList
            slots={selectedDay.slots}
            timeZone={timeZone}
            emptyTitle="В этот день нет слотов"
            emptyDescription="Выберите другой день."
          />
        ) : null}
      </div>
    </section>
  )
}

export type CalendarWidgetProps = {
  days: CalendarDayData[]
  monthLabel: string
  startOffset: number
  timeZone: string
}
