import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CalendarDay } from './calendar-grid'
import { CalendarGrid } from './calendar-grid'

function makeDays(count: number): CalendarDay[] {
  return Array.from({ length: count }, (_, index) => {
    const date = index + 1
    const state = date % 7 === 0 ? 'full' : date % 5 === 0 ? 'empty' : 'free'

    return {
      date,
      state,
      freeCount: state === 'free' ? (date % 4) + 1 : undefined,
      isToday: date === 14,
      isSelected: date === 16,
      hasMyBooking: date === 14 || date === 18
    }
  })
}

const meta = {
  title: 'Organisms/CalendarGrid',
  component: CalendarGrid,
  args: {
    days: makeDays(31)
  },
  render: (args) => (
    <div className="w-[28rem] bg-canvas p-4">
      <CalendarGrid {...args} />
    </div>
  )
} satisfies Meta<typeof CalendarGrid>

export default meta

export const Month31: Story = {}

export const Month30: Story = {
  args: { days: makeDays(30) }
}

export const Month29: Story = {
  args: { days: makeDays(29) }
}

export const Month28: Story = {
  args: { days: makeDays(28) }
}

export const Empty: Story = {
  args: { days: [] }
}

export const WithOffset: Story = {
  args: { days: makeDays(30), startOffset: 3 }
}

type Story = StoryObj<typeof meta>
