import { useMemo } from 'react'
import { useAppStore } from '../../context/AppStore'
import { currentWorker } from '../../data/workers'
import TaskCard from '../../components/tasks/TaskCard'

export default function WorkerDashboard() {
  const drains = useAppStore((s) => s.drains)

  const myTasks = useMemo(
    () => drains.filter((d) => d.assignedTo === currentWorker.id && d.status !== 'completed').sort((a, b) => b.riskScore - a.riskScore),
    [drains]
  )

  return (
    <div className="px-4 py-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Good morning, {currentWorker.name.split(' ')[0]}
      </p>
      <h1 className="mt-1 text-xl font-bold text-white">{myTasks.length} task{myTasks.length !== 1 ? 's' : ''} assigned today</h1>

      <div className="mt-5 space-y-3">
        {myTasks.length === 0 && (
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 text-center text-sm text-slate-500">
            No tasks assigned right now. Check back after the admin dispatches new work orders.
          </div>
        )}
        {myTasks.map((d, i) => (
          <TaskCard key={d.id} drain={d} distanceKm={Number((1.2 + i * 0.6).toFixed(1))} />
        ))}
      </div>
    </div>
  )
}
