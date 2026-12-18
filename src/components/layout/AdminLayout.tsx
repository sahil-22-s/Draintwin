import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Network, TrendingUp, Boxes, ListChecks, Radio, CloudRain, FileText, Settings,
  Menu, X, Bell, ChevronDown, Users, Droplets, RotateCcw, Home,
} from 'lucide-react'
import { useAppStore } from '../../context/AppStore'
import NotificationDropdown from './NotificationDropdown'

const navItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/network', label: 'Drainage Network', icon: Network },
  { to: '/admin/risk', label: 'Risk Analysis', icon: TrendingUp },
  { to: '/admin/digital-twin', label: 'Digital Twin', icon: Boxes },
  { to: '/admin/interventions', label: 'Interventions', icon: ListChecks },
  { to: '/admin/sensors', label: 'Sensors', icon: Radio },
  { to: '/admin/rainfall', label: 'Rainfall', icon: CloudRain },
  { to: '/admin/reports', label: 'Reports', icon: FileText },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const notifications = useAppStore((s) => s.notifications)
  const resetDemoData = useAppStore((s) => s.resetDemoData)
  const navigate = useNavigate()

  const Sidebar = (
    <div className="flex h-full w-64 flex-col border-r border-white/5 bg-navy-900">
      <div className="flex items-center gap-2.5 border-b border-white/5 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
          <Droplets size={18} />
        </div>
        <div>
          <p className="text-sm font-extrabold tracking-tight text-white">DRAINTWIN AI</p>
          <p className="text-[10px] uppercase tracking-wider text-slate-500">Municipal Intelligence Platform</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setDrawerOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-cyan-500/10 text-cyan-300' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`
            }
          >
            <item.icon size={16} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/5 p-3">
        <button
          onClick={() => navigate('/worker')}
          className="mb-2 flex w-full items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
        >
          <Users size={13} /> Switch to Worker View
        </button>
        <div className="mb-2 grid grid-cols-2 gap-1.5">
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-2 py-1.5 text-[11px] font-semibold text-slate-400 hover:bg-white/5 hover:text-slate-200"
          >
            <Home size={12} /> Roles
          </button>
          <button
            onClick={resetDemoData}
            title="Reset demo data to initial state"
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-2 py-1.5 text-[11px] font-semibold text-slate-400 hover:bg-white/5 hover:text-amber-300"
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">AD</div>
          <div>
            <p className="text-xs font-semibold text-white">Admin User</p>
            <p className="text-[10px] text-slate-500">Municipal Administrator</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-navy-950 text-slate-100">
      <div className="hidden lg:block">{Sidebar}</div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setDrawerOpen(false)} />
          <div className="absolute left-0 top-0 h-full">{Sidebar}</div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/5 bg-navy-900/60 px-4 py-3 lg:px-6">
          <button className="rounded-lg p-2 text-slate-300 hover:bg-white/5 lg:hidden" onClick={() => setDrawerOpen(true)}>
            <Menu size={20} />
          </button>
          <div className="hidden items-center gap-2 lg:flex">
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-400">
              Heavy Rainfall Expected
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className="relative rounded-lg p-2 text-slate-300 hover:bg-white/5"
              >
                <Bell size={18} />
                {notifications.length > 0 && (
                  <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
                )}
              </button>
              {notifOpen && <NotificationDropdown onClose={() => setNotifOpen(false)} />}
            </div>
            <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-white/5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-300">
                AD
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>

      {drawerOpen && (
        <button
          className="fixed right-4 top-4 z-[60] rounded-lg bg-navy-800 p-2 text-white lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <X size={18} />
        </button>
      )}
    </div>
  )
}
