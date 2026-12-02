import type { Meta, StoryObj } from '@storybook/react-vite'
import { SlotCard } from './slot-card'

const meta = {
  title: 'Organisms/SlotCard',
  component: SlotCard,
  args: {
    title: 'Созвон с клиентом',
    startTime: '14:00',
    endTime: '15:00',
    description: 'Разбираем требования к доске, проверяем слоты и ёмкость.',
    booked: 2,
    capacity: 5
  },
  render: (args) => (
    <div className="w-96 bg-canvas p-4">
      <SlotCard {...args} />
    </div>
  )
} satisfies Meta<typeof SlotCard>

export default meta

export const Book: Story = {}

export const Cancel: Story = {
  args: { action: 'cancel', booked: 3 }
}

export const Full: Story = {
  args: { action: 'full', booked: 5 }
}

export const Loading: Story = {
  args: { action: 'loading' }
}

export const ExpandedDescription: Story = {
  args: {
    defaultExpanded: true,
    description:
      'Подробное описание слота: что обсуждаем, какие материалы подготовить и сколько времени займёт каждый блок. Длинный текст проверяет свёрнутое и развёрнутое состояние.'
  }
}

type Story = StoryObj<typeof meta>
