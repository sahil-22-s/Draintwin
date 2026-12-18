import { useMemo } from 'react'
import { FileCheck2 } from 'lucide-react'
import { useAppStore } from '../../context/AppStore'
import { currentWorker } from '../../data/workers'

export default function WorkerReports() {
  const drains = useAppStore((s) => s.drains)
  const completed = useMemo(() => drains.filter((d) => d.assignedTo === currentWorker.id && d.status === 'completed'), [drains])

  return (
    <div className="px-4 py-5">
      <h1 className="text-xl font-bold text-white">My Reports</h1>
      <p className="mt-1 text-sm text-slate-400">Work order history and submitted inspections</p>

      <div className="mt-5 space-y-2">
        {completed.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 text-center text-sm text-slate-500">
            Completed work orders will appear here.
          </div>
        )}
        {completed.map((d) => (
          <div key={d.id} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/10 text-green-400">
              <FileCheck2 size={16} />
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-white">{d.id} — {d.recommendedAction.replace('_', ' ')}</p>
              <p className="text-xs text-slate-400">{d.ward} · Completed {new Date(d.lastDesilted).toLocaleDateString('en-IN')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
