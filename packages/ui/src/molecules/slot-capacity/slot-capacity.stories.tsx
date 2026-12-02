import type { Meta, StoryObj } from '@storybook/react-vite'
import { SlotCapacity } from './slot-capacity'

const meta = {
  title: 'Molecules/SlotCapacity',
  component: SlotCapacity,
  args: {
    booked: 1,
    capacity: 5
  },
  render: (args) => (
    <div className="w-64 bg-canvas p-4">
      <SlotCapacity {...args} />
    </div>
  )
} satisfies Meta<typeof SlotCapacity>

export default meta

export const Free: Story = {}

export const Low: Story = {
  args: { booked: 4 }
}

export const Full: Story = {
  args: { booked: 5 }
}

export const WithoutLabel: Story = {
  args: { booked: 2, showLabel: false }
}

type Story = StoryObj<typeof meta>
