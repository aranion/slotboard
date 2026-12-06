import type { Meta, StoryObj } from '@storybook/react-vite'
import type { DataTableColumn, DataTableProps } from './data-table'
import { DataTable } from './data-table'

const columns: DataTableColumn<UserRow>[] = [
  { key: 'name', header: 'Имя', render: (row) => row.name },
  { key: 'email', header: 'Email', render: (row) => row.email },
  { key: 'role', header: 'Роль', align: 'right', render: (row) => row.role }
]

const rows: UserRow[] = [
  { id: '1', name: 'Анна Смирнова', email: 'anna@slotboard.dev', role: 'manager' },
  { id: '2', name: 'Игорь Петров', email: 'igor@slotboard.dev', role: 'user' },
  { id: '3', name: 'Мария Ким', email: 'maria@slotboard.dev', role: 'admin' }
]

function UserTable(props: DataTableProps<UserRow>) {
  return <DataTable<UserRow> {...props} />
}

const meta = {
  title: 'Organisms/DataTable',
  component: UserTable,
  args: {
    columns,
    rows,
    getRowKey: (row) => row.id
  },
  render: (args) => (
    <div className="w-[32rem] bg-canvas p-4">
      <UserTable {...args} />
    </div>
  )
} satisfies Meta<typeof UserTable>

export default meta

export const Default: Story = {}

export const Empty: Story = {
  args: { rows: [] }
}

export const Loading: Story = {
  args: { loading: true }
}

type UserRow = {
  id: string
  name: string
  email: string
  role: string
}

type Story = StoryObj<typeof meta>
