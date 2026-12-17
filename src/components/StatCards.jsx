import { MessageSquare, Mail } from 'lucide-react'

function GradientCard({ title, h, min, from, to, delay }) {
  return (
    <div
      style={{ animationDelay: delay }}
      className={`group relative animate-fade-up overflow-hidden rounded-3xl bg-gradient-to-br ${from} ${to} p-6
      transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-2xl`}
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-150" />
      <div className="absolute -bottom-10 right-6 h-28 w-28 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125" />
      <p className="relative text-sm text-white/90 sm:text-base">{title}</p>
      <p className="relative mt-4 flex items-baseline gap-1 text-white">
        <span className="text-4xl font-bold sm:text-5xl">{h}</span>
        <span className="mr-2 text-sm opacity-80">h</span>
        <span className="text-4xl font-bold sm:text-5xl">{min}</span>
        <span className="text-sm opacity-80">min</span>
      </p>
    </div>
  )
}

function MiniStat({ icon: Icon, label, badge, badgeClass, iconClass, delay }) {
  return (
    <div
      style={{ animationDelay: delay }}
      className="card flex animate-fade-up items-center justify-between !rounded-2xl px-5 py-4"
    >
      <div className="flex items-center gap-4">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full text-white ${iconClass}`}
        >
          <Icon size={20} />
        </span>
        <span className="font-medium text-white">{label}</span>
      </div>
      <span className={`rounded-lg px-3 py-1 text-sm font-medium ${badgeClass}`}>
        {badge}
      </span>
    </div>
  )
}

export default function StatCards() {
  return (
    <>
      <GradientCard
        title="Avg First Reply Time"
        h="30"
        min="15"
        from="from-fuchsia-500"
        to="to-violet-500"
        delay="0.05s"
      />
      <GradientCard
        title="Avg Full Resolve Time"
        h="22"
        min="40"
        from="from-cyan-400"
        to="to-blue-500"
        delay="0.15s"
      />
      <div className="flex flex-col gap-4 sm:col-span-2 xl:col-span-1">
        <MiniStat
          icon={MessageSquare}
          label="Messages"
          badge="-20%"
          badgeClass="bg-rose-500/20 text-rose-300"
          iconClass="bg-gradient-to-br from-pink-400 to-fuchsia-500"
          delay="0.25s"
        />
        <MiniStat
          icon={Mail}
          label="Emails"
          badge="+33%"
          badgeClass="bg-teal-500/20 text-teal-300"
          iconClass="bg-gradient-to-br from-cyan-400 to-blue-500"
          delay="0.35s"
        />
      </div>
    </>
  )
}
