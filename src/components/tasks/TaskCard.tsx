import { useNavigate } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'
import type { DrainSegment } from '../../types'
import RiskBadge from '../risk/RiskBadge'

export default function TaskCard({ drain, distanceKm }: { drain: DrainSegment; distanceKm?: number }) {
  const navigate = useNavigate()
  const urgent = drain.riskLevel === 'critical'

  return (
    <button
      onClick={() => navigate(`/worker/task/${drain.id}`)}
      className={`w-full rounded-xl border p-4 text-left transition-all active:scale-[0.98] ${
        urgent ? 'border-red-500/30 bg-red-500/[0.06]' : 'border-white/10 bg-white/[0.03]'
      }`}
    >
      <div className="flex items-start justify-between">
        {urgent && (
          <span className="mb-2 inline-block rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
            URGENT
          </span>
        )}
        <RiskBadge level={drain.riskLevel} size="sm" />
      </div>
      <p className="mt-1 font-mono text-lg font-bold text-white">{drain.id}</p>
      <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
        <MapPin size={11} /> {drain.ward}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-slate-500">{drain.recommendedAction.replace('_', ' ')}</p>
          <p className="text-xs font-semibold text-slate-300">Priority: {drain.priority}</p>
        </div>
        <div className="flex items-center gap-1.5 text-cyan-400">
          {distanceKm && <span className="text-xs font-medium">{distanceKm} km</span>}
          <ArrowRight size={16} />
        </div>
      </div>
    </button>
  )
}
