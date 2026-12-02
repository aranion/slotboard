import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from './spinner'

const meta = {
  title: 'Atoms/Spinner',
  component: Spinner
} satisfies Meta<typeof Spinner>

export default meta

export const Default: Story = {}

export const Small: Story = {
  args: { size: 'sm' }
}

export const Large: Story = {
  args: { size: 'lg' }
}

type Story = StoryObj<typeof meta>
