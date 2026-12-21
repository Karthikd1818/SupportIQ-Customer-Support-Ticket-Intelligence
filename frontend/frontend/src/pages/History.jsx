
import { useMemo, useState } from 'react'
import {
  Search,
  History as HistoryIcon,
  FileText,
  Filter,
  Ticket,
  AlertTriangle,
  Clock3,
  Layers3,
  X,
  ArrowDownToLine,
} from 'lucide-react'

export default function History({ history = [] }) {
  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const filteredHistory = useMemo(() => {
    return history.filter((ticket) => {
      const query = search.toLowerCase()

      const matchesSearch =
        ticket.Subject?.toLowerCase().includes(query) ||
        ticket.Type?.toLowerCase().includes(query) ||
        ticket.Queue?.toLowerCase().includes(query)

      const matchesPriority =
        priorityFilter === 'All' ||
        ticket.Priority?.toLowerCase() === priorityFilter.toLowerCase()

      return matchesSearch && matchesPriority
    })
  }, [history, search, priorityFilter])

  const exportCSV = () => {
    if (!filteredHistory.length) return

    const headers = ['Time', 'Subject', 'Type', 'Priority', 'Queue']

    const rows = filteredHistory.map((ticket) =>
      headers.map((header) =>
        `"${String(ticket[header] ?? '').replace(/"/g, '""')}"`
      ).join(',')
    )

    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'supportiq-ticket-history.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  const priorityStyle = {
    high: 'border-red-200 bg-red-50 text-red-700',
    medium: 'border-amber-200 bg-amber-50 text-amber-700',
    low: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  }

  const highCount = history.filter(
    (ticket) => ticket.Priority?.toLowerCase() === 'high'
  ).length

  const mediumCount = history.filter(
    (ticket) => ticket.Priority?.toLowerCase() === 'medium'
  ).length

  const lowCount = history.filter(
    (ticket) => ticket.Priority?.toLowerCase() === 'low'
  ).length

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
            <HistoryIcon size={17} />
            TICKET MANAGEMENT
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Ticket History
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Track, search and review previously analysed customer support tickets.
          </p>
        </div>

        <button
          onClick={exportCSV}
          disabled={!filteredHistory.length}
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
        >
          <ArrowDownToLine size={17} />
          Export Records
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Ticket size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">
              ALL RECORDS
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            {history.length}
          </p>
          <p className="mt-1 text-sm text-slate-500">Total analysed tickets</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <AlertTriangle size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">
              HIGH PRIORITY
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            {highCount}
          </p>
          <p className="mt-1 text-sm text-slate-500">Urgent attention required</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Clock3 size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">
              MEDIUM PRIORITY
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            {mediumCount}
          </p>
          <p className="mt-1 text-sm text-slate-500">Standard attention</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Layers3 size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">
              LOW PRIORITY
            </span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            {lowCount}
          </p>
          <p className="mt-1 text-sm text-slate-500">Lower urgency tickets</p>
        </div>

      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-blue-600" />
          <h3 className="font-bold text-slate-900">Search & Filters</h3>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row">

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by subject, ticket type or support queue..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-10 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 lg:min-w-48"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            Showing <strong className="text-slate-800">{filteredHistory.length}</strong> of{' '}
            <strong className="text-slate-800">{history.length}</strong> records
          </p>

          {(search || priorityFilter !== 'All') && (
            <button
              onClick={() => {
                setSearch('')
                setPriorityFilter('All')
              }}
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Records table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <HistoryIcon size={20} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Analysis Records
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Customer ticket prediction log
              </p>
            </div>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            {filteredHistory.length} Records
          </span>
        </div>

        {filteredHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4">Date & Time</th>
                  <th className="px-5 py-4">Ticket Subject</th>
                  <th className="px-5 py-4">Classification</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">Assigned Queue</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredHistory.map((ticket, index) => (
                  <tr
                    key={ticket.id ?? `${ticket.Time}-${index}`}
                    className="transition hover:bg-blue-50/40"
                  >
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                      {ticket.Time}
                    </td>

                    <td className="max-w-xs px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
                          <FileText size={16} />
                        </div>
                        <span className="truncate font-semibold text-slate-800">
                          {ticket.Subject}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                        {ticket.Type}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${priorityStyle[ticket.Priority?.toLowerCase()] || 'border-slate-200 bg-slate-100 text-slate-600'}`}>
                        {ticket.Priority}
                      </span>
                    </td>

                    <td className="max-w-xs px-5 py-4 text-xs font-medium text-slate-600">
                      {ticket.Queue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 rounded-2xl bg-slate-100 p-4">
              <FileText size={30} className="text-slate-400" />
            </div>

            <h3 className="font-bold text-slate-800">
              {history.length
                ? 'No matching tickets found'
                : 'No tickets analysed yet'}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              {history.length
                ? 'Try changing your search keywords or priority filter.'
                : 'Analyse your first customer support ticket to start building your prediction history.'}
            </p>
          </div>
        )}

        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
          <p className="text-xs text-slate-400">
            SupportIQ · Ticket analysis records are stored in this browser.
          </p>
        </div>

      </div>
    </div>
  )
}
