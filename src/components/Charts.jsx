import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { MoreHorizontal } from 'lucide-react'
import {
  ticketsMonthly,
  replyResolve,
  ticketsByType,
  newVsReturned,
  weekDays,
} from '../data'

const tooltipStyle = {
  background: '#d946ef',
  border: 'none',
  borderRadius: 10,
  color: '#fff',
  fontSize: 12,
}

export function TicketsLineChart() {
  return (
    <div className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: '0.3s' }}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="card-title">Tickets Created vs Tickets Solved</h3>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-2">
            Tickets Solved <span className="h-0.5 w-8 bg-neon-blue" />
          </span>
          <span className="flex items-center gap-2">
            Tickets Created{' '}
            <span className="w-8 border-t-2 border-dotted border-neon-purple" />
          </span>
        </div>
      </div>
      <div className="h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={ticketsMonthly} margin={{ left: -20, right: 8, top: 8 }}>
            <CartesianGrid stroke="#ffffff14" />
            <XAxis dataKey="m" stroke="#94a3b8" fontSize={12} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} domain={[20, 90]} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#a855f7' }} />
            <Line
              type="monotone"
              dataKey="solved"
              stroke="#5aaaf0"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 7, fill: '#22e5d6' }}
              animationDuration={1600}
            />
            <Line
              type="monotone"
              dataKey="created"
              stroke="#a855f7"
              strokeWidth={2.5}
              strokeDasharray="2 5"
              strokeLinecap="round"
              dot={false}
              activeDot={{ r: 7, fill: '#a855f7' }}
              animationDuration={1600}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function ReplyResolveCard() {
  return (
    <div className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: '0.4s' }}>
      <h3 className="card-title mb-4">First Reply and Full Resolve Time</h3>
      <div className="h-44 sm:h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={replyResolve} margin={{ left: 0, right: 0, top: 10 }}>
            <defs>
              <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b9cf5" stopOpacity={0.7} />
                <stop offset="100%" stopColor="#a855f7" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <Tooltip
              contentStyle={{ ...tooltipStyle, background: '#14b8c4' }}
              formatter={(v) => [`${(v / 20).toFixed(1)} hours`, '']}
              labelFormatter={(l) => `${l} October`}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke="#5aaaf0"
              strokeWidth={2}
              fill="url(#areaG)"
              activeDot={{ r: 7, fill: '#22e5d6' }}
              animationDuration={1600}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <button className="mt-4 flex w-full items-center justify-between rounded-xl bg-navy-700 px-4 py-3 text-sm text-white transition-colors hover:bg-navy-600">
        View full statement
        <MoreHorizontal size={18} className="text-neon-blue" />
      </button>
    </div>
  )
}

export function TicketsByType() {
  return (
    <div className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: '0.5s' }}>
      <h3 className="card-title mb-2">Tickets By Type</h3>
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="h-48 w-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ticketsByType}
                dataKey="value"
                innerRadius="68%"
                outerRadius="100%"
                paddingAngle={0}
                stroke="none"
                startAngle={90}
                endAngle={-270}
                animationDuration={1400}
              >
                {ticketsByType.map((e) => (
                  <Cell key={e.name} fill={e.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          {ticketsByType.map((t) => (
            <li
              key={t.name}
              className="flex items-center gap-3 text-sm transition-transform hover:translate-x-1"
            >
              <span
                className="h-5 w-5 rounded-full border-[3px]"
                style={{ borderColor: t.color }}
              />
              {t.name}
              <span className="text-xs text-slate-400">{t.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function NewVsReturned() {
  return (
    <div className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: '0.6s' }}>
      <h3 className="card-title mb-2">New Tickets vs Returned Tickets</h3>
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="relative h-48 w-48 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={newVsReturned}
                dataKey="value"
                innerRadius="80%"
                outerRadius="100%"
                stroke="none"
                startAngle={90}
                endAngle={-270}
                animationDuration={1400}
              >
                {newVsReturned.map((e) => (
                  <Cell key={e.name} fill={e.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-sm text-slate-300">Returned Tickets</span>
            <span className="text-lg font-medium text-white">1,200</span>
          </div>
        </div>
        <ul className="space-y-3">
          {newVsReturned.map((t) => (
            <li
              key={t.name}
              className="flex items-center gap-3 transition-transform hover:translate-x-1"
            >
              <span
                className="h-5 w-5 rounded-full border-[3px]"
                style={{ borderColor: t.color }}
              />
              <div>
                <p className="text-[11px] text-slate-400">{t.value}%</p>
                <p className="text-sm text-white">{t.name}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function WeekDayBars() {
  return (
    <div className="card animate-fade-up p-5 sm:p-6" style={{ animationDelay: '0.7s' }}>
      <h3 className="card-title mb-4">Number of Tickets / Week Day</h3>
      <div className="h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weekDays} margin={{ left: -30, right: 0, top: 8 }}>
            <defs>
              <linearGradient id="barG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22e5d6" />
                <stop offset="100%" stopColor="#6d5fe0" />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ffffff10" />
            <XAxis dataKey="d" stroke="#94a3b8" fontSize={12} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} hide />
            <Tooltip
              contentStyle={tooltipStyle}
              cursor={{ fill: 'rgba(168,85,247,0.1)' }}
            />
            <Bar
              dataKey="v"
              fill="url(#barG)"
              radius={[4, 4, 0, 0]}
              barSize={28}
              animationDuration={1400}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
