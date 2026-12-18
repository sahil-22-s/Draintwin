import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Navigation, PlayCircle } from 'lucide-react'
import DrainMap from '../../components/maps/DrainMap'
import RiskBadge from '../../components/risk/RiskBadge'
import Button from '../../components/ui/Button'
import { useAppStore } from '../../context/AppStore'
import { currentWorker } from '../../data/workers'

export default function WorkerMap() {
  const drains = useAppStore((s) => s.drains)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const navigate = useNavigate()

  const myDrains = useMemo(() => drains.filter((d) => d.assignedTo === currentWorker.id), [drains])
  const selected = drains.find((d) => d.id === selectedId)

  return (
    <div className="flex h-[calc(100vh-160px)] flex-col">
      <div className="h-2/3">
        <DrainMap drains={drains} selectedId={selectedId} onSelectDrain={setSelectedId} height="100%" />
      </div>

      <div className="flex-1 overflow-y-auto border-t border-white/5 bg-navy-900/60 p-4">
        {!selected ? (
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Assigned tasks nearby</p>
            <div className="space-y-2">
              {myDrains.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedId(d.id)}
                  className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5 text-left"
                >
                  <div>
                    <p className="font-mono text-sm font-bold text-white">{d.id}</p>
                    <p className="text-xs text-slate-400">{d.ward}</p>
                  </div>
                  <RiskBadge level={d.riskLevel} size="sm" />
                </button>
              ))}
              {myDrains.length === 0 && <p className="text-sm text-slate-500">No assigned drains on the map yet.</p>}
            </div>
          </div>
        ) : (
          <div>
            <p className="font-mono text-lg font-bold text-white">{selected.id}</p>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
              {selected.recommendedAction === 'DESILT' ? 'DESILTING REQUIRED' : selected.recommendedAction.replace('_', ' ')}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <RiskBadge level={selected.riskLevel} />
              <span className="text-sm text-slate-400">{selected.riskScore}/100</span>
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Reason</p>
            <ul className="mt-1 space-y-1 text-sm text-slate-300">
              {selected.siltLevel > 30 && <li>• {selected.siltLevel}% estimated silt level</li>}
              <li>• Reduced effective capacity ({selected.effectiveCapacity.toFixed(1)} of {selected.capacity.toFixed(1)} m³/s)</li>
              {selected.historicalFloods > 0 && <li>• {selected.historicalFloods} historical waterlogging incidents</li>}
            </ul>
            <div className="mt-4 flex gap-2">
              <Button variant="secondary" icon={<Navigation size={14} />} fullWidth>Navigate</Button>
              <Button icon={<PlayCircle size={14} />} fullWidth onClick={() => navigate(`/worker/task/${selected.id}`)}>
                Start Work
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
