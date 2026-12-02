import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '../../atoms'
import { FormField } from './form-field'

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  args: {
    id: 'email',
    label: 'Email',
    hint: 'На этот адрес придёт подтверждение записи.',
    children: () => null
  },
  argTypes: {
    children: { control: false, table: { disable: true } }
  },
  render: (args) => (
    <div className="w-80 bg-canvas p-4 text-ink">
      <FormField {...args}>
        {(control) => <Input {...control} placeholder="you@example.com" />}
      </FormField>
    </div>
  )
} satisfies Meta<typeof FormField>

export default meta

export const Default: Story = {}

export const Required: Story = {
  args: { required: true }
}

export const WithError: Story = {
  args: { error: 'Введите корректный email', hint: undefined }
}

type Story = StoryObj<typeof meta>
