import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeShowcase } from './ThemeShowcase'

const meta = {
  title: 'Theme/Overview',
  component: ThemeShowcase,
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof ThemeShowcase>

export default meta

export const Default: Story = {}

type Story = StoryObj<typeof meta>
