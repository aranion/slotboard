import type { ReactNode } from 'react'
import { joinClassNames } from '../../lib/join-class-names'

const skeletonRowIds = ['skeleton-1', 'skeleton-2', 'skeleton-3'] as const

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  loading = false,
  emptyMessage = 'Нет данных'
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-card ring-1 ring-line">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-canvas text-left text-xs uppercase tracking-wide text-ink-muted">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={joinClassNames(
                  'px-3 py-2 font-medium',
                  column.align === 'right' && 'text-right'
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? skeletonRows(columns) : renderRows(rows, columns, getRowKey, emptyMessage)}
        </tbody>
      </table>
    </div>
  )
}

function renderRows<T>(
  rows: T[],
  columns: DataTableColumn<T>[],
  getRowKey: (row: T) => string,
  emptyMessage: string
) {
  if (rows.length === 0) {
    return (
      <tr>
        <td colSpan={columns.length} className="px-3 py-6 text-center text-ink-muted">
          {emptyMessage}
        </td>
      </tr>
    )
  }

  return rows.map((row) => (
    <tr key={getRowKey(row)} className="border-t border-line">
      {columns.map((column) => (
        <td
          key={column.key}
          className={joinClassNames('px-3 py-2 text-ink', column.align === 'right' && 'text-right')}
        >
          {column.render(row)}
        </td>
      ))}
    </tr>
  ))
}

function skeletonRows<T>(columns: DataTableColumn<T>[]) {
  return skeletonRowIds.map((rowId) => (
    <tr key={rowId} className="border-t border-line">
      {columns.map((column) => (
        <td key={column.key} className="px-3 py-2">
          <span className="block h-4 w-full animate-pulse rounded bg-line" />
        </td>
      ))}
    </tr>
  ))
}

export type DataTableColumn<T> = {
  key: string
  header: string
  align?: 'left' | 'right'
  render: (row: T) => ReactNode
}

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[]
  rows: T[]
  getRowKey: (row: T) => string
  loading?: boolean
  emptyMessage?: string
}
