
import {
  Ticket,
  AlertTriangle,
  ClipboardList,
  UserCheck,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const iconMap = {
  tickets: Ticket,
  priority: AlertTriangle,
  requests: ClipboardList,
  review: UserCheck,
};

const colorMap = {
  blue: {
    icon: "bg-blue-50 text-blue-600 ring-blue-100",
    accent: "bg-blue-500",
  },
  red: {
    icon: "bg-red-50 text-red-600 ring-red-100",
    accent: "bg-red-500",
  },
  purple: {
    icon: "bg-purple-50 text-purple-600 ring-purple-100",
    accent: "bg-purple-500",
  },
  amber: {
    icon: "bg-amber-50 text-amber-600 ring-amber-100",
    accent: "bg-amber-500",
  },
};

export default function StatCard({
  title,
  value,
  description,
  icon,
  color = "blue",
}) {
  const Icon = iconMap[icon] || Ticket;
  const selectedColor = colorMap[color] || colorMap.blue;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">

      <div
        className={`absolute left-0 top-0 h-1 w-full ${selectedColor.accent} opacity-80`}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 break-words text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {value}
          </h3>
        </div>

        <div
          className={`shrink-0 rounded-xl p-3 ring-1 ${selectedColor.icon}`}
        >
          <Icon size={22} strokeWidth={2} />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <div className="flex min-w-0 items-center gap-2">
          <TrendingUp
            size={15}
            className="shrink-0 text-slate-400"
          />

          <span className="truncate text-xs font-medium text-slate-500">
            {description}
          </span>
        </div>

        <ArrowUpRight
          size={16}
          className="shrink-0 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-500"
        />
      </div>
    </div>
  );
}
