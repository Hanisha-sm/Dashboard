/**
 * DataTable — Sortable, filterable, paginated dark-theme data table.
 * Props:
 *   data     — array of objects (row data)
 *   columns  — optional array of column keys to display (default: all keys)
 *   pageSize — rows per page (default 20)
 *   compact  — bool, reduce row height (default false)
 */
import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, Search, ChevronLeft, ChevronRight } from 'lucide-react'

export default function DataTable({ data = [], columns, pageSize = 20, compact = false }) {
  const [sortCol, setSortCol] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [filter, setFilter] = useState('')
  const [page, setPage] = useState(0)

  // Determine columns from first row if not provided
  const cols = useMemo(() => {
    if (columns) return columns
    if (data.length === 0) return []
    return Object.keys(data[0])
  }, [data, columns])

  // Filter rows
  const filtered = useMemo(() => {
    if (!filter.trim()) return data
    const q = filter.toLowerCase()
    return data.filter(row =>
      cols.some(c => String(row[c] ?? '').toLowerCase().includes(q))
    )
  }, [data, filter, cols])

  // Sort rows
  const sorted = useMemo(() => {
    if (!sortCol) return filtered
    return [...filtered].sort((a, b) => {
      const av = a[sortCol] ?? ''
      const bv = b[sortCol] ?? ''
      const cmp = typeof av === 'number'
        ? av - bv
        : String(av).localeCompare(String(bv))
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortCol, sortDir])

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pageData = sorted.slice(page * pageSize, (page + 1) * pageSize)

  function handleSort(col) {
    if (sortCol === col) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortCol(col)
      setSortDir('asc')
    }
    setPage(0)
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-24 text-slate-500 text-sm">
        No data available.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Filter bar */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Filter rows..."
          value={filter}
          onChange={e => { setFilter(e.target.value); setPage(0) }}
          className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-lg pl-8 pr-4 py-2 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-[rgba(0,245,255,0.3)] transition-colors"
        />
      </div>

      {/* Table */}
      <div className="overflow-auto rounded-lg border border-[rgba(255,255,255,0.06)]">
        <table className="w-full text-xs text-slate-300 border-collapse">
          <thead>
            <tr className="border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)]">
              {cols.map(col => (
                <th
                  key={col}
                  onClick={() => handleSort(col)}
                  className="px-3 py-2.5 text-left text-slate-400 font-medium uppercase tracking-wider cursor-pointer select-none whitespace-nowrap hover:text-[#00f5ff] transition-colors"
                >
                  <span className="inline-flex items-center gap-1">
                    {col.replace(/_/g, ' ')}
                    {sortCol === col
                      ? sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                      : <ChevronUp size={12} className="opacity-20" />
                    }
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((row, ri) => (
              <tr
                key={ri}
                className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,245,255,0.02)] transition-colors"
              >
                {cols.map(col => (
                  <td
                    key={col}
                    className={`px-3 font-mono ${compact ? 'py-1' : 'py-2'} whitespace-nowrap text-slate-300 max-w-[200px] overflow-hidden text-ellipsis`}
                  >
                    {row[col] === null || row[col] === undefined ? (
                      <span className="text-slate-600 italic">null</span>
                    ) : String(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{sorted.length} rows {filter ? `(filtered from ${data.length})` : ''}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className="p-1 rounded hover:bg-[rgba(255,255,255,0.05)] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={14} />
          </button>
          <span>Page {page + 1} / {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="p-1 rounded hover:bg-[rgba(255,255,255,0.05)] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
