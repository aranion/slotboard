import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './input'

const meta = {
  title: 'Atoms/Input',
  component: Input,
  args: {
    placeholder: 'you@example.com'
  }
} satisfies Meta<typeof Input>

export default meta

export const Default: Story = {}

export const WithValue: Story = {
  args: { defaultValue: 'manager@slotboard.dev' }
}

export const Invalid: Story = {
  args: { defaultValue: 'not-an-email', 'aria-invalid': true }
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'you@example.com' }
}

type Story = StoryObj<typeof meta>
