
import {
  LayoutDashboard,
  Ticket,
  History,
  ChartNoAxesCombined,
  Settings,
  Headset,
  Sparkles,
  ChevronRight,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard, id: 'dashboard' },
  { name: 'Ticket Analysis', icon: Ticket, id: 'analysis' },
  { name: 'Prediction History', icon: History, id: 'history' },
  { name: 'Analytics', icon: ChartNoAxesCombined, id: 'analytics' },
]

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sticky top-0 flex h-screen w-20 shrink-0 flex-col border-r border-slate-800 bg-[#101828] text-white transition-all duration-300 md:w-64">

      {/* Brand */}
      <div className="flex h-[88px] items-center justify-center gap-3 border-b border-slate-800 px-3 md:justify-start md:px-6">
        <div className="rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 shadow-lg shadow-blue-900/30">
          <Headset size={23} />
        </div>

        <div className="hidden md:block">
          <h1 className="text-xl font-bold tracking-wide">SupportIQ</h1>
          <p className="text-[11px] text-slate-400">
            AI Intelligence Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-2 py-7 md:px-4">
        <p className="mb-4 hidden px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 md:block">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const active = activePage === item.id

            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                title={item.name}
                className={`group relative flex w-full items-center justify-center gap-3 rounded-xl px-3 py-3.5 text-sm font-medium transition-all duration-200 md:justify-start md:px-4 ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-2 h-9 w-1 rounded-r-full bg-blue-300" />
                )}

                <Icon
                  size={20}
                  className={`shrink-0 transition-transform duration-200 ${
                    active ? '' : 'group-hover:scale-110'
                  }`}
                />

                <span className="hidden flex-1 text-left md:block">
                  {item.name}
                </span>

                {active && (
                  <ChevronRight
                    size={16}
                    className="hidden text-blue-200 md:block"
                  />
                )}
              </button>
            )
          })}
        </nav>

        <p className="mb-4 mt-10 hidden px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 md:block">
          Preferences
        </p>

        <button
          title="Settings"
          className="flex w-full items-center justify-center gap-3 rounded-xl px-3 py-3.5 text-sm text-slate-400 transition-all duration-200 hover:bg-slate-800 hover:text-white md:justify-start md:px-4"
        >
          <Settings size={20} />
          <span className="hidden md:block">Settings</span>
        </button>
      </div>

      {/* AI Status */}
      <div className="mx-2 mb-5 rounded-xl border border-slate-700/80 bg-slate-800/70 p-3 md:mx-4 md:p-4">
        <div className="flex items-center justify-center gap-2 md:justify-start">
          <Sparkles size={17} className="shrink-0 text-blue-400" />
          <span className="hidden text-sm font-semibold md:block">
            AI Engine
          </span>
        </div>

        <div className="mt-3 hidden items-center gap-2 md:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs text-slate-400">
            Models configured
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="hidden items-center justify-between border-t border-slate-800 px-6 py-5 md:flex">
        <span className="text-xs text-slate-500">Version 1.0.0</span>
        <span className="text-xs text-slate-600">© SupportIQ</span>
      </div>
    </aside>
  )
}
