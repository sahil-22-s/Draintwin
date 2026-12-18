import { useMemo } from 'react'
import { useAppStore } from '../../context/AppStore'
import { currentWorker } from '../../data/workers'
import TaskCard from '../../components/tasks/TaskCard'
import RiskBadge from '../../components/risk/RiskBadge'

export default function WorkerTasks() {
  const drains = useAppStore((s) => s.drains)

  const mine = useMemo(() => drains.filter((d) => d.assignedTo === currentWorker.id), [drains])
  const active = mine.filter((d) => d.status !== 'completed')
  const done = mine.filter((d) => d.status === 'completed')

  return (
    <div className="px-4 py-5">
      <h1 className="text-xl font-bold text-white">My Tasks</h1>

      <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">Active ({active.length})</p>
      <div className="space-y-3">
        {active.map((d) => <TaskCard key={d.id} drain={d} />)}
        {active.length === 0 && <p className="text-sm text-slate-500">No active tasks.</p>}
      </div>

      <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Completed ({done.length})</p>
      <div className="space-y-2">
        {done.map((d) => (
          <div key={d.id} className="flex items-center justify-between rounded-lg border border-green-500/20 bg-green-500/[0.05] px-3 py-2.5">
            <div>
              <p className="font-mono text-sm font-bold text-white">{d.id}</p>
              <p className="text-xs text-slate-400">{d.ward}</p>
            </div>
            <RiskBadge level={d.riskLevel} size="sm" />
          </div>
        ))}
        {done.length === 0 && <p className="text-sm text-slate-500">No completed work orders yet.</p>}
      </div>
    </div>
  )
}
