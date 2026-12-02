import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './avatar'

const photo =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="%23c7d2fe"/><circle cx="48" cy="38" r="17" fill="%23373a52"/><rect x="18" y="62" width="60" height="34" rx="17" fill="%23373a52"/></svg>'

const meta = {
  title: 'Atoms/Avatar',
  component: Avatar,
  args: {
    name: 'Анна Смирнова'
  }
} satisfies Meta<typeof Avatar>

export default meta

export const Initials: Story = {}

export const WithImage: Story = {
  args: { src: photo }
}

export const Large: Story = {
  args: { size: 'lg' }
}

export const Small: Story = {
  args: { size: 'sm' }
}

type Story = StoryObj<typeof meta>
