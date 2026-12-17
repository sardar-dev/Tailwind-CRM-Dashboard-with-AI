import { useState } from 'react'
import { Menu } from 'lucide-react'
import Sidebar from './components/Sidebar'
import StatCards from './components/StatCards'
import {
  TicketsLineChart,
  ReplyResolveCard,
  TicketsByType,
  NewVsReturned,
  WeekDayBars,
} from './components/Charts'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative min-h-screen overflow-hidden p-0 sm:p-4 lg:p-8">
      {/* floating decorative blobs */}
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 animate-float rounded-full bg-neon-purple/20 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 animate-float rounded-full bg-neon-cyan/10 blur-3xl"
        style={{ animationDelay: '3s' }}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1600px] overflow-hidden bg-navy-900/95 shadow-2xl sm:rounded-[2.5rem]">
        <Sidebar open={open} onClose={() => setOpen(false)} />

        <main className="min-w-0 flex-1 bg-navy-950/60 p-4 sm:p-6 lg:p-8">
          {/* mobile top bar */}
          <div className="mb-5 flex items-center justify-between lg:hidden">
            <h1 className="text-lg font-semibold text-white">CRM Dashboard</h1>
            <button
              onClick={() => setOpen(true)}
              className="rounded-xl bg-navy-700 p-2 text-white transition hover:bg-neon-purple/40"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
            {/* left: 3 cols */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:col-span-3 xl:grid-cols-3">
              <StatCards />

              <div className="sm:col-span-2 xl:col-span-3">
                <TicketsLineChart />
              </div>

              <div className="sm:col-span-2 xl:col-span-3">
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <TicketsByType />
                  <NewVsReturned />
                </div>
              </div>
            </div>

            {/* right: 1 col */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-1 xl:content-start">
              <ReplyResolveCard />
              <WeekDayBars />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
