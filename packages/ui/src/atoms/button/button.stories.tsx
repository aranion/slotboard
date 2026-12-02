import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './button'

const meta = {
  title: 'Atoms/Button',
  component: Button,
  args: {
    children: 'Записаться'
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost', 'danger']
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md']
    }
  }
} satisfies Meta<typeof Button>

export default meta

export const Primary: Story = {}

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Отмена' }
}

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Подробнее' }
}

export const Danger: Story = {
  args: { variant: 'danger', children: 'Удалить слот' }
}

export const Small: Story = {
  args: { size: 'sm', children: 'Записаться' }
}

export const Loading: Story = {
  args: { loading: true, children: 'Записываем…' }
}

export const Disabled: Story = {
  args: { disabled: true, children: 'Мест нет' }
}

type Story = StoryObj<typeof meta>
