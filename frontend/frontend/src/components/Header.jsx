import { useState } from 'react'
import {
  Bell,
  Search,
  Sparkles,
  ChevronRight,
} from 'lucide-react'

const pageInfo = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Monitor your customer support intelligence.',
  },
  analysis: {
    title: 'Ticket Analysis',
    subtitle: 'Classify and intelligently route customer tickets.',
  },
  history: {
    title: 'Prediction History',
    subtitle: 'Review your previously analyzed tickets.',
  },
  analytics: {
    title: 'Analytics',
    subtitle: 'Explore your ticket prediction insights.',
  },
}

export default function Header({ activePage }) {
  const currentPage = pageInfo[activePage] || pageInfo.dashboard

  const [today] = useState(() =>
    new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
  )

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">

        {/* Page Information */}
        <div className="min-w-0">
          <div className="mb-1 hidden items-center gap-2 text-xs text-slate-400 sm:flex">
            <span>Workspace</span>
            <ChevronRight size={13} />
            <span className="font-medium text-blue-600">
              {currentPage.title}
            </span>
          </div>

          <h2 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            {currentPage.title}
          </h2>

          <p className="mt-1 hidden text-xs text-slate-500 sm:block sm:text-sm">
            {currentPage.subtitle}
          </p>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">

          {/* Date */}
          <div className="hidden text-right lg:block">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Today
            </p>
            <p className="text-sm font-semibold text-slate-700">
              {today}
            </p>
          </div>

          {/* AI Status */}
          <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-700">
              AI Engine Ready
            </span>
            <Sparkles size={14} className="text-emerald-600" />
          </div>

          {/* Search */}
          <button
            title="Search"
            className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <Search size={18} />
          </button>

          {/* Notifications */}
          <button
            title="Notifications"
            className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <Bell size={18} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-blue-500" />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-2 border-l border-slate-200 pl-3 sm:gap-3 sm:pl-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white shadow-md">
              SA
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Support Admin
              </p>
              <p className="text-[11px] text-slate-400">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
