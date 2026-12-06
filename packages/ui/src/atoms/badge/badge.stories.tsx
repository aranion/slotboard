import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './badge'

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  args: {
    children: 'черновик'
  }
} satisfies Meta<typeof Badge>

export default meta

export const Neutral: Story = {}

export const Accent: Story = {
  args: { variant: 'accent', children: 'сегодня' }
}

export const AccentSolid: Story = {
  args: { variant: 'accent-solid', children: 'открыта запись' }
}

export const Success: Story = {
  args: { variant: 'success', children: 'свободно' }
}

export const Warning: Story = {
  args: { variant: 'warning', children: 'мало мест' }
}

export const Danger: Story = {
  args: { variant: 'danger', children: 'полно' }
}

type Story = StoryObj<typeof meta>
