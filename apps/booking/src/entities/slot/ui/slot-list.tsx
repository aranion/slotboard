import type { Slot } from '@slotboard/contracts'
import { Badge, SlotCapacity } from '@slotboard/ui'
import { formatSlotDay, formatSlotTime, groupSlotsByDay } from '../lib/slot-time'

export function SlotList({
  slots,
  timeZone,
  emptyTitle = 'Пока нет слотов',
  emptyDescription = 'Менеджер ещё не добавил расписание.'
}: SlotListProps) {
  const days = groupSlotsByDay(slots, timeZone)

  if (days.length === 0) {
    return (
      <div className="rounded-card bg-surface p-8 text-center ring-1 ring-line">
        <p className="text-ink">{emptyTitle}</p>
        <p className="mt-1 text-sm text-ink-muted">{emptyDescription}</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {days.map((day) => {
        const firstSlot = day.slots[0]
        if (!firstSlot) return null

        return (
          <section key={day.date} aria-labelledby={`slot-day-${day.date}`} className="space-y-3">
            <h3 id={`slot-day-${day.date}`} className="text-lg font-semibold capitalize text-ink">
              {formatSlotDay(firstSlot.startsAt, timeZone)}
            </h3>

            <ul className="space-y-3">
              {day.slots.map((slot) => (
                <li key={slot.id}>
                  <article className="space-y-3 rounded-card bg-surface p-4 ring-1 ring-line">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-ink-muted">
                          {formatSlotTime(slot.startsAt, slot.endsAt, timeZone)}
                        </p>
                        <h4 className="text-base font-semibold text-ink">{slot.name}</h4>
                      </div>
                      <Badge variant={slot.bookedCount >= slot.capacity ? 'danger' : 'success'}>
                        {slot.bookedCount >= slot.capacity ? 'Мест нет' : 'Есть места'}
                      </Badge>
                    </div>

                    {slot.description ? (
                      <p className="text-sm text-ink-muted">{slot.description}</p>
                    ) : null}

                    <SlotCapacity booked={slot.bookedCount} capacity={slot.capacity} />
                  </article>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

export type SlotListProps = {
  slots: Slot[]
  timeZone: string
  emptyTitle?: string
  emptyDescription?: string
}
