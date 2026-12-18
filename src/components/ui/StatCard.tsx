import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  label: string
  value: string
  sublabel?: string
  icon: LucideIcon
  tone?: 'default' | 'critical' | 'high' | 'medium' | 'low' | 'accent'
  delay?: number
}

const toneClasses: Record<string, string> = {
  default: 'text-slate-200 bg-slate-500/10 border-slate-500/20',
  critical: 'text-red-400 bg-red-500/10 border-red-500/20',
  high: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  low: 'text-green-400 bg-green-500/10 border-green-500/20',
  accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
}

export default function StatCard({ label, value, sublabel, icon: Icon, tone = 'default', delay = 0 }: StatCardProps) {
  return (
    <div
      className="glass rounded-xl p-4 animate-fadeIn"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
        <div className={`rounded-lg border p-1.5 ${toneClasses[tone]}`}>
          <Icon size={14} />
        </div>
      </div>
      <p className="mt-2 text-2xl font-bold text-white font-mono tabular-nums">{value}</p>
      {sublabel && <p className="mt-1 text-xs text-slate-500">{sublabel}</p>}
    </div>
  )
}
