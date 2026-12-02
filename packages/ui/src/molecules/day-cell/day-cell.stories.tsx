import type { Meta, StoryObj } from '@storybook/react-vite'
import { DayCell } from './day-cell'

const meta = {
  title: 'Molecules/DayCell',
  component: DayCell,
  args: {
    day: 14,
    state: 'free',
    freeCount: 3
  },
  render: (args) => (
    <div className="w-24 bg-canvas p-2">
      <DayCell {...args} />
    </div>
  )
} satisfies Meta<typeof DayCell>

export default meta

export const Free: Story = {}

export const Full: Story = {
  args: { state: 'full', freeCount: undefined }
}

export const Empty: Story = {
  args: { state: 'empty', freeCount: undefined }
}

export const Today: Story = {
  args: { isToday: true }
}

export const Selected: Story = {
  args: { isSelected: true, hasMyBooking: true }
}

export const MyBooking: Story = {
  args: { hasMyBooking: true }
}

type Story = StoryObj<typeof meta>
