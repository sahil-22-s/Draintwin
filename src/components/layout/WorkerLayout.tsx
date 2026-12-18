import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Home, MapPinned, ListChecks, FileBarChart, User, Droplets, LayoutDashboard } from 'lucide-react'
import { currentWorker } from '../../data/workers'

const navItems = [
  { to: '/worker', label: 'Home', icon: Home, end: true },
  { to: '/worker/map', label: 'Map', icon: MapPinned },
  { to: '/worker/tasks', label: 'Tasks', icon: ListChecks },
  { to: '/worker/reports', label: 'Reports', icon: FileBarChart },
  { to: '/worker/profile', label: 'Profile', icon: User },
]

export default function WorkerLayout() {
  const navigate = useNavigate()
  return (
    <div className="flex min-h-screen flex-col bg-navy-950 text-slate-100">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/5 bg-navy-900/90 px-4 py-3.5 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
            <Droplets size={16} />
          </div>
          <div>
            <p className="text-sm font-extrabold leading-none tracking-tight text-white">DRAINTWIN AI</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">Field Operations</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-slate-400 hover:bg-white/5 hover:text-slate-200"
          >
            <Home size={12} /> Roles
          </button>
          <button
            onClick={() => navigate('/admin')}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 hover:bg-white/5"
          >
            <LayoutDashboard size={12} /> Admin View
          </button>
        </div>
      </header>

      <div className="flex items-center justify-between border-b border-white/5 bg-navy-900/40 px-4 py-2">
        <p className="text-xs text-slate-400">
          Worker: <span className="font-semibold text-slate-200">{currentWorker.name}</span>
        </p>
        <span className="inline-flex items-center gap-1 rounded-full border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-[10px] font-semibold text-green-400">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> ON DUTY
        </span>
      </div>

      <main className="flex-1 pb-20">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/5 bg-navy-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-stretch justify-between px-2 py-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-[10px] font-semibold transition-colors ${
                  isActive ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                }`
              }
            >
              <item.icon size={19} />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
