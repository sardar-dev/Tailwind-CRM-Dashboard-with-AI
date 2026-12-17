import {
  User,
  BarChart3,
  Megaphone,
  Ticket,
  Download,
  X,
} from 'lucide-react'
import { useState } from 'react'

const sections = [
  {
    title: 'Profile',
    icon: User,
    items: [],
  },
  {
    title: 'Report',
    icon: BarChart3,
    items: ['Graphs', 'Texts'],
  },
  {
    title: 'Channels',
    icon: Megaphone,
    items: ['Email', 'Phone Call', 'Online Chat'],
  },
  {
    title: 'Tickets Status',
    icon: Ticket,
    items: ['Created', 'Open', 'Responded', 'Solved', 'Other', 'Deleted'],
  },
]

export default function Sidebar({ open, onClose }) {
  const [active, setActive] = useState('Graphs')

  return (
    <>
      {/* mobile overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform overflow-y-auto bg-navy-900 p-6
        transition-transform duration-300 lg:static lg:z-auto lg:w-64 lg:shrink-0 lg:translate-x-0 xl:w-72
        ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="mb-8 flex items-center justify-between">
          <h1 className="bg-gradient-to-r from-white to-neon-purple bg-clip-text text-2xl font-bold text-transparent">
            CRM Dashboard
          </h1>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-5">
          {sections.map(({ title, icon: Icon, items }) => (
            <div key={title} className="border-b border-white/5 pb-4 last:border-0">
              <div className="mb-2 flex items-center gap-3 text-sm font-semibold uppercase tracking-wide text-neon-pink">
                <Icon size={18} />
                {title}
              </div>
              <ul className="space-y-1">
                {items.map((item) => {
                  const isActive = active === item
                  return (
                    <li key={item}>
                      <button
                        onClick={() => {
                          setActive(item)
                          onClose?.()
                        }}
                        className={`group relative flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm
                        transition-all duration-200
                        ${
                          isActive
                            ? 'bg-neon-purple/20 text-white'
                            : 'text-slate-300 hover:translate-x-1 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <span className="absolute -left-6 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[14px] border-l-[14px] border-y-transparent border-l-neon-purple" />
                        )}
                        {item}
                        {item === 'Solved' && (
                          <span className="animate-pulse rounded-full bg-neon-pink px-3 py-0.5 text-xs font-medium text-white">
                            new
                          </span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            Full Tickets Report
            <span className="rounded bg-pink-500 px-1.5 py-0.5 text-[9px] font-bold">
              PDF
            </span>
          </div>
          <p className="mb-3 mt-1 text-xs text-slate-400">Download report</p>
          <button className="group flex w-full items-center justify-between rounded-full bg-gradient-to-r from-neon-pink to-neon-purple px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_8px_24px_-6px_rgba(217,70,239,0.7)] active:scale-95">
            Download
            <Download
              size={16}
              className="transition-transform group-hover:translate-y-0.5"
            />
          </button>
        </div>
      </aside>
    </>
  )
}
