
import {
  Ticket,
  AlertTriangle,
  Layers3,
  ArrowRight,
  Sparkles,
  Clock3,
  BrainCircuit,
  Activity,
  ShieldCheck,
  Zap,
} from 'lucide-react'

import StatCard from '../components/StatCard'

export default function Dashboard({ history = [], setActivePage }) {
  const totalTickets = history.length

  const highPriority = history.filter(
    (ticket) => ticket.Priority?.toLowerCase() === 'high'
  ).length

  const requestTickets = history.filter(
    (ticket) => ticket.Type?.toLowerCase() === 'request'
  ).length

  const uniqueQueues = new Set(
    history.map((ticket) => ticket.Queue).filter(Boolean)
  ).size

  const stats = [
    {
      title: 'Total Analysed Tickets',
      value: totalTickets,
      description: 'Recorded in this session',
      icon: 'tickets',
      color: 'blue',
    },
    {
      title: 'High Priority Tickets',
      value: highPriority,
      description: 'Predicted as high priority',
      icon: 'priority',
      color: 'red',
    },
    {
      title: 'Request Tickets',
      value: requestTickets,
      description: 'Classified as requests',
      icon: 'requests',
      color: 'purple',
    },
    {
      title: 'Active Support Queues',
      value: uniqueQueues,
      description: 'Queues represented in history',
      icon: 'review',
      color: 'amber',
    },
  ]

  const priorityStyle = {
    high: 'bg-red-50 text-red-700 border-red-100',
    medium: 'bg-amber-50 text-amber-700 border-amber-100',
    low: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  }

  return (
    <div className="space-y-7">

      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#142b55] via-[#1d4ed8] to-[#4338ca] p-6 text-white shadow-xl shadow-blue-900/10 md:p-9">

        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-12 h-52 w-52 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-[-90px] right-40 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100 backdrop-blur-sm">
              <Sparkles size={15} />
              AI-POWERED SUPPORT INTELLIGENCE
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Smarter Support.
              <br />
              <span className="text-blue-200">
                Faster Decisions.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 md:text-base">
              Transform customer support operations with intelligent
              ticket classification, priority prediction and automated
              support queue recommendations.
            </p>

            <button
              onClick={() => setActivePage('analysis')}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Analyse New Ticket
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="hidden min-w-[190px] flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur-md lg:flex">
            <div className="rounded-2xl bg-white/15 p-4">
              <BrainCircuit size={42} />
            </div>
            <p className="mt-4 text-lg font-bold">3 AI Models</p>
            <p className="mt-1 text-xs text-blue-100">
              Classification & Routing
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Models configured
            </div>
          </div>

        </div>
      </section>

      {/* KPI Cards */}
      <section>
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-slate-900">
              Workspace Overview
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Key metrics from your ticket prediction activity.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-400">
            Current browser session
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center md:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                <Activity size={18} />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Recent Ticket Activity
              </h3>
            </div>

            <p className="mt-2 text-xs text-slate-500">
              Latest AI prediction records.
            </p>
          </div>

          <button
            onClick={() => setActivePage('history')}
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-blue-600 transition hover:text-blue-800 sm:self-center"
          >
            View All History
            <ArrowRight size={16} />
          </button>
        </div>

        {history.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {history.slice(0, 5).map((ticket, index) => (
              <div
                key={ticket.id ?? `${ticket.Time}-${index}`}
                className="flex flex-col justify-between gap-4 px-5 py-5 transition hover:bg-slate-50/80 md:flex-row md:items-center md:px-6"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="shrink-0 rounded-xl border border-blue-100 bg-blue-50 p-2.5 text-blue-600">
                    <Ticket size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {ticket.Subject}
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock3 size={12} />
                      {ticket.Time}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:justify-end">
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                    {ticket.Type}
                  </span>

                  <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${priorityStyle[ticket.Priority?.toLowerCase()] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                    {ticket.Priority}
                  </span>

                  <span className="max-w-full truncate rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700">
                    {ticket.Queue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
            <div className="mb-4 rounded-2xl bg-slate-100 p-4 text-slate-500">
              <Clock3 size={28} />
            </div>

            <h4 className="font-semibold text-slate-800">
              No ticket activity yet
            </h4>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your analysed tickets will appear here. Start by
              submitting your first customer support ticket.
            </p>

            <button
              onClick={() => setActivePage('analysis')}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Analyse First Ticket
              <ArrowRight size={16} />
            </button>
          </div>
        )}

      </section>

      {/* AI Model Information */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-900">
            AI Intelligence Engine
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Machine learning models powering SupportIQ.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">

          {[
            {
              name: 'Ticket Classification',
              model: 'XLM-RoBERTa',
              detail: '4 ticket categories',
              icon: Ticket,
              color: 'blue',
            },
            {
              name: 'Priority Prediction',
              model: 'TF-IDF + LinearSVC',
              detail: '3 priority levels',
              icon: AlertTriangle,
              color: 'amber',
            },
            {
              name: 'Intelligent Routing',
              model: 'TF-IDF + LinearSVC',
              detail: '10 support queues',
              icon: Layers3,
              color: 'purple',
            },
          ].map((item) => {
            const Icon = item.icon

            const colors = {
              blue: 'bg-blue-50 text-blue-600 border-blue-100',
              amber: 'bg-amber-50 text-amber-600 border-amber-100',
              purple: 'bg-purple-50 text-purple-600 border-purple-100',
            }

            return (
              <div
                key={item.name}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/50"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl border p-3 ${colors[item.color]}`}>
                    <Icon size={21} />
                  </div>
                  <ShieldCheck size={18} className="text-emerald-500" />
                </div>

                <h4 className="mt-5 text-sm font-bold text-slate-800">
                  {item.name}
                </h4>

                <p className="mt-1 text-sm font-medium text-slate-600">
                  {item.model}
                </p>

                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                  <Zap size={14} className="text-blue-500" />
                  <span className="text-xs text-slate-500">
                    {item.detail}
                  </span>
                </div>
              </div>
            )
          })}

        </div>
      </section>

    </div>
  )
}
