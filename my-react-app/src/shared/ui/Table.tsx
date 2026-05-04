import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Column<T> {
  key: string
  header: string
  render?: (row: T) => React.ReactNode
  sortable?: boolean
  width?: string
  align?: 'left' | 'center' | 'right'
}

interface SortState {
  key: string
  dir: 'asc' | 'desc'
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  rowKey: (row: T) => string | number
  sort?: SortState
  onSort?: (key: string) => void
  onRowClick?: (row: T) => void
  loading?: boolean
  empty?: React.ReactNode
  className?: string
  stickyHeader?: boolean
}

// ─── Component ──────────────────────────────────────────────────────────────

export function Table<T>({
  columns,
  data,
  rowKey,
  sort,
  onSort,
  onRowClick,
  loading,
  empty,
  className = '',
  stickyHeader,
}: TableProps<T>) {
  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <table className="w-full text-sm">
        <thead className={stickyHeader ? 'sticky top-0 z-10' : ''}>
          <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
            {columns.map(col => (
              <th
                key={col.key}
                style={{ width: col.width }}
                className={`
                  px-4 py-3 font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap
                  ${col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left'}
                  ${col.sortable && onSort ? 'cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200' : ''}
                `}
                onClick={() => col.sortable && onSort && onSort(col.key)}
              >
                <span className="inline-flex items-center gap-1">
                  {col.header}
                  {col.sortable && (
                    sort?.key === col.key ? (
                      sort.dir === 'asc'
                        ? <ChevronUp size={13} style={{ color: 'rgb(var(--p-600))' }} />
                        : <ChevronDown size={13} style={{ color: 'rgb(var(--p-600))' }} />
                    ) : (
                      <ChevronsUpDown size={13} className="text-slate-300 dark:text-slate-600" />
                    )
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
          {loading ? (
            <tr>
              <td colSpan={columns.length} className="py-12 text-center">
                <div className="inline-flex flex-col items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-full border-2 border-slate-200 dark:border-slate-600 animate-spin"
                    style={{ borderTopColor: 'rgb(var(--p-600))' }}
                  />
                  <span className="text-xs text-slate-400">Loading…</span>
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                {empty ?? (
                  <p className="text-center text-slate-400 dark:text-slate-500 py-10 text-sm">No data</p>
                )}
              </td>
            </tr>
          ) : (
            data.map(row => (
              <tr
                key={rowKey(row)}
                onClick={() => onRowClick?.(row)}
                className={`
                  bg-white dark:bg-slate-800 transition-colors
                  ${onRowClick ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50' : ''}
                `}
              >
                {columns.map(col => (
                  <td
                    key={col.key}
                    className={`
                      px-4 py-3 text-slate-700 dark:text-slate-300
                      ${col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : ''}
                    `}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

// ─── Pagination ──────────────────────────────────────────────────────────────

interface PaginationProps {
  page: number
  total: number
  perPage: number
  onChange: (page: number) => void
}

export function Pagination({ page, total, perPage, onChange }: PaginationProps) {
  const pages = Math.ceil(total / perPage)
  if (pages <= 1) return null

  const from = (page - 1) * perPage + 1
  const to = Math.min(page * perPage, total)

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-700">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {from}–{to} of {total}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-600
            text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700
            disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Prev
        </button>
        {Array.from({ length: Math.min(pages, 7) }, (_, i) => {
          const p = i + 1
          return (
            <button
              key={p}
              onClick={() => onChange(p)}
              className={`px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${
                p === page
                  ? 'text-white border-transparent'
                  : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
              style={p === page ? { backgroundColor: 'rgb(var(--p-600))', borderColor: 'rgb(var(--p-600))' } : undefined}
            >
              {p}
            </button>
          )
        })}
        <button
          onClick={() => onChange(page + 1)}
          disabled={page >= pages}
          className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-600
            text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700
            disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  )
}
