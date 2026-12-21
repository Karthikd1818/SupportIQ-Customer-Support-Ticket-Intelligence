
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

import {
  ChartNoAxesCombined,
  TrendingUp,
  Layers,
  Ticket,
  AlertTriangle,
  Activity,
  BrainCircuit,
  ArrowUpRight,
} from 'lucide-react'

const COLORS = [
  '#3B82F6',
  '#8B5CF6',
  '#F59E0B',
  '#10B981',
  '#EF4444',
  '#06B6D4',
  '#EC4899',
  '#64748B',
  '#84CC16',
  '#A855F7',
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-500">{label || payload[0].name}</p>
      <p className="mt-1 text-lg font-bold text-slate-900">
        {payload[0].value} tickets
      </p>
    </div>
  )
}

export default function Analytics({ history = [] }) {

  const priorityData = ['High', 'Medium', 'Low'].map((priority) => ({
    name: priority,
    count: history.filter(
      (ticket) => ticket.Priority?.toLowerCase() === priority.toLowerCase()
    ).length,
  }))

  const typeData = ['Incident', 'Request', 'Problem', 'Change'].map((type) => ({
    name: type,
    count: history.filter(
      (ticket) => ticket.Type?.toLowerCase() === type.toLowerCase()
    ).length,
  }))

  const queueCounts = history.reduce((acc, ticket) => {
    const queue = ticket.Queue || 'Unknown'
    acc[queue] = (acc[queue] || 0) + 1
    return acc
  }, {})

  const queueData = Object.entries(queueCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  const total = history.length
  const highCount = priorityData[0].count
  const uniqueQueues = queueData.length

  const highPercentage = total
    ? ((highCount / total) * 100).toFixed(1)
    : '0.0'

  const typeChartData = typeData.filter((item) => item.count > 0)

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
          <ChartNoAxesCombined size={17} />
          DATA INTELLIGENCE
        </div>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Analytics Overview
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Understand ticket patterns, priority distribution and intelligent support routing.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
            <Activity size={14} />
            Live from prediction history
          </span>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Ticket size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">TOTAL</span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            {total}
          </p>
          <p className="mt-1 text-sm text-slate-500">Analysed tickets</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <AlertTriangle size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">URGENT</span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            {highCount}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            High priority · {highPercentage}%
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Layers size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">ROUTING</span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            {uniqueQueues}
          </p>
          <p className="mt-1 text-sm text-slate-500">Represented support queues</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <BrainCircuit size={21} />
            </div>
            <span className="text-xs font-semibold text-slate-400">AI ENGINE</span>
          </div>
          <p className="mt-4 text-3xl font-bold tabular-nums text-slate-900">
            03
          </p>
          <p className="mt-1 text-sm text-slate-500">Prediction models</p>
        </div>

      </div>

      {total > 0 ? (
        <>
          {/* Main charts */}
          <div className="grid gap-6 xl:grid-cols-2">

            {/* Priority chart */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Priority Distribution
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Predicted urgency levels
                  </p>
                </div>
                <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                  <TrendingUp size={19} />
                </div>
              </div>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={priorityData} margin={{ top: 10, right: 10, left: -15, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748B', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F1F5F9' }} />
                    <Bar
                      dataKey="count"
                      fill="#3B82F6"
                      radius={[7, 7, 0, 0]}
                      maxBarSize={65}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 border-t border-slate-100 pt-4">
                {priorityData.map((item, index) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${
                      index === 0 ? 'bg-red-500' :
                      index === 1 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    <span className="text-xs text-slate-500">
                      {item.name}: <strong className="text-slate-800">{item.count}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Type chart */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Ticket Type Distribution
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Classification across ticket categories
                  </p>
                </div>
                <div className="rounded-xl bg-purple-50 p-2.5 text-purple-600">
                  <Layers size={19} />
                </div>
              </div>

              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={typeChartData}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="46%"
                      outerRadius={95}
                      innerRadius={55}
                      paddingAngle={3}
                    >
                      {typeChartData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[typeData.findIndex((item) => item.name === entry.name)]}
                          stroke="white"
                          strokeWidth={3}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      verticalAlign="bottom"
                      iconType="circle"
                      iconSize={9}
                      wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Queue chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold text-slate-900">
                  Support Queue Distribution
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Ticket volume across assigned support departments
                </p>
              </div>

              <span className="flex w-fit items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700">
                <Layers size={14} />
                {uniqueQueues} Queues
              </span>
            </div>

            <div className="h-[420px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={queueData}
                  layout="vertical"
                  margin={{ left: 15, right: 25, top: 5, bottom: 5 }}
                  barCategoryGap={12}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={175}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 11 }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8FAFC' }} />
                  <Bar
                    dataKey="count"
                    fill="#8B5CF6"
                    radius={[0, 7, 7, 0]}
                    maxBarSize={25}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Queue ranking */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <ArrowUpRight size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">
                  Queue Activity Summary
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Ranked by number of predicted tickets
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {queueData.map((queue, index) => {
                const percentage = total
                  ? (queue.count / total) * 100
                  : 0

                return (
                  <div key={queue.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                          {index + 1}
                        </span>
                        <span className="truncate text-sm font-medium text-slate-700">
                          {queue.name}
                        </span>
                      </div>

                      <span className="shrink-0 text-xs font-bold tabular-nums text-slate-800">
                        {queue.count} <span className="font-normal text-slate-400">({percentage.toFixed(1)}%)</span>
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <ChartNoAxesCombined size={32} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            Analytics will appear here
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Analyse customer support tickets first. Your charts and
            queue insights will automatically update using prediction history.
          </p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <Activity size={17} className="mt-0.5 shrink-0 text-slate-500" />
        <p className="text-xs leading-6 text-slate-500">
          Analytics reflect predictions stored in this browser's history.
          These visualizations describe prediction activity and do not represent
          the models' independent test-set evaluation metrics.
        </p>
      </div>

    </div>
  )
}
