import { AlertTriangle, AlertCircle, Info, Radio } from 'lucide-react'
import { useAppStore } from '../../context/AppStore'
import type { NotificationItem } from '../../types'

const config: Record<NotificationItem['level'], { icon: React.ElementType; color: string }> = {
  CRITICAL: { icon: AlertTriangle, color: 'text-red-400 bg-red-500/10' },
  HIGH: { icon: AlertCircle, color: 'text-orange-400 bg-orange-500/10' },
  INFO: { icon: Info, color: 'text-cyan-400 bg-cyan-500/10' },
  SENSOR: { icon: Radio, color: 'text-purple-400 bg-purple-500/10' },
}

export default function NotificationDropdown({ onClose }: { onClose: () => void }) {
  const notifications = useAppStore((s) => s.notifications)
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute right-0 z-50 mt-2 w-80 animate-slideIn overflow-hidden rounded-xl border border-white/10 bg-navy-850 shadow-2xl">
        <div className="border-b border-white/5 px-4 py-3">
          <p className="text-sm font-semibold text-white">Notifications</p>
        </div>
        <div className="max-h-80 overflow-y-auto">
          {notifications.slice(0, 8).map((n) => {
            const c = config[n.level]
            const Icon = c.icon
            return (
              <div key={n.id} className="flex gap-3 border-b border-white/5 px-4 py-3 last:border-0 hover:bg-white/[0.03]">
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${c.color}`}>
                  <Icon size={14} />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-200">{n.message}</p>
                  <p className="mt-0.5 text-[10px] text-slate-500">{n.timeAgo}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
