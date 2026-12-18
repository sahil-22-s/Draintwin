import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ChevronLeft, Camera, MapPinned, CheckCircle2 } from 'lucide-react'
import { useAppStore } from '../../context/AppStore'
import RiskBadge from '../../components/risk/RiskBadge'
import Button from '../../components/ui/Button'
import type { InspectionRecord, InterventionAction } from '../../types'

type Stage = 'overview' | 'inspection' | 'completion' | 'done'

const conditions: InspectionRecord['condition'][] = ['Clean', 'Moderate Silt', 'Heavy Silt', 'Blocked', 'Damaged']
const waterLevels: InspectionRecord['waterLevel'][] = ['Normal', 'High', 'Critical']
const workTypes: InterventionAction[] = ['DESILT', 'CLEAR_BLOCKAGE', 'REPAIR', 'INSPECT']

export default function TaskDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const drain = useAppStore((s) => s.drains.find((d) => d.id === id))
  const submitInspection = useAppStore((s) => s.submitInspection)
  const completeWork = useAppStore((s) => s.completeWork)

  const [stage, setStage] = useState<Stage>('overview')

  // Inspection form state
  const [condition, setCondition] = useState<InspectionRecord['condition']>('Heavy Silt')
  const [waterLevel, setWaterLevel] = useState<InspectionRecord['waterLevel']>('Normal')
  const [siltLevel, setSiltLevel] = useState(50)
  const [blockage, setBlockage] = useState(false)
  const [notes, setNotes] = useState('')
  const [photoName, setPhotoName] = useState<string | null>(null)

  // Completion form state
  const [workPerformed, setWorkPerformed] = useState<InterventionAction[]>(['DESILT'])
  const [siltRemoved, setSiltRemoved] = useState(120)
  const [volume, setVolume] = useState(3.2)
  const [completionNotes, setCompletionNotes] = useState('')

  if (!drain) {
    return (
      <div className="p-6 text-center text-sm text-slate-400">
        Task not found. <button onClick={() => navigate('/worker')} className="text-cyan-400 underline">Go back</button>
      </div>
    )
  }

  const toggleWorkType = (t: InterventionAction) => {
    setWorkPerformed((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
  }

  const handleSubmitInspection = () => {
    const record: InspectionRecord = {
      condition,
      waterLevel,
      siltLevel,
      blockage,
      notes,
      photoName: photoName ?? undefined,
      location: navigator.geolocation ? undefined : undefined,
      submittedAt: new Date().toISOString(),
    }
    submitInspection(drain.id, record)
    setStage('completion')
  }

  const handleComplete = () => {
    completeWork(drain.id, {
      workPerformed,
      siltRemovedKg: siltRemoved,
      volumeM3: volume,
      notes: completionNotes,
      beforePhotoName: 'before_site.jpg',
      afterPhotoName: 'after_site.jpg',
    })
    setStage('done')
  }

  return (
    <div className="px-4 py-4">
      <button onClick={() => navigate(-1)} className="mb-3 flex items-center gap-1 text-xs font-semibold text-slate-400">
        <ChevronLeft size={15} /> Back
      </button>

      {stage === 'overview' && (
        <div className="space-y-4">
          <div className={`rounded-2xl border p-5 ${drain.riskLevel === 'critical' ? 'border-red-500/30 bg-red-500/[0.06]' : 'border-white/10 bg-white/[0.03]'}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Task</p>
            <h1 className="text-xl font-bold text-white">{drain.recommendedAction.replace('_', ' ')} DRAIN</h1>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-[10px] uppercase text-slate-500">Drain</p><p className="font-mono font-bold text-white">{drain.id}</p></div>
              <div><p className="text-[10px] uppercase text-slate-500">Location</p><p className="font-semibold text-white">{drain.ward}</p></div>
              <div><p className="text-[10px] uppercase text-slate-500">Priority</p><p className="font-semibold text-white">{drain.priority}</p></div>
              <div><p className="text-[10px] uppercase text-slate-500">Risk</p><RiskBadge level={drain.riskLevel} size="sm" /></div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Why</p>
            <ul className="space-y-1 text-sm text-slate-300">
              <li>• {drain.siltLevel}% estimated silt</li>
              <li>• Reduced effective capacity</li>
              <li>• {drain.historicalFloods} historical flooding incidents</li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Field Instructions</p>
            <ol className="list-decimal space-y-1 pl-4 text-sm text-slate-300">
              <li>Inspect drain inlet</li>
              <li>Confirm blockage/silt</li>
              <li>Record condition</li>
              <li>Complete desilting</li>
              <li>Upload evidence</li>
            </ol>
          </div>

          <div className="flex gap-2">
            <Button variant="secondary" fullWidth icon={<MapPinned size={14} />}>Navigate</Button>
            <Button fullWidth onClick={() => setStage('inspection')}>Start Task</Button>
          </div>
        </div>
      )}

      {stage === 'inspection' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">Field Inspection</h2>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Drain Condition</p>
            <div className="flex flex-wrap gap-2">
              {conditions.map((c) => (
                <button key={c} onClick={() => setCondition(c)} className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${condition === c ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300' : 'border-white/10 text-slate-400'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Water Level</p>
            <div className="flex flex-wrap gap-2">
              {waterLevels.map((w) => (
                <button key={w} onClick={() => setWaterLevel(w)} className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${waterLevel === w ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300' : 'border-white/10 text-slate-400'}`}>
                  {w}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Silt Level: {siltLevel}%</p>
            <input type="range" min={0} max={100} value={siltLevel} onChange={(e) => setSiltLevel(Number(e.target.value))} className="w-full accent-cyan-500" />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-3 py-3">
            <span className="text-sm text-slate-300">Blockage present</span>
            <div className="flex gap-2">
              <button onClick={() => setBlockage(true)} className={`rounded-lg px-3 py-1 text-xs font-semibold ${blockage ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-slate-400'}`}>Yes</button>
              <button onClick={() => setBlockage(false)} className={`rounded-lg px-3 py-1 text-xs font-semibold ${!blockage ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-slate-400'}`}>No</button>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Notes</p>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="w-full rounded-lg border border-white/10 bg-white/[0.02] p-3 text-sm text-slate-200 placeholder:text-slate-600" placeholder="Describe site conditions..." />
          </div>

          <button
            onClick={() => setPhotoName('site_inspection.jpg')}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 bg-white/[0.02] py-4 text-sm text-slate-400"
          >
            <Camera size={16} /> {photoName ? `${photoName} attached` : 'Upload site photo'}
          </button>

          <Button fullWidth onClick={handleSubmitInspection}>Submit Inspection</Button>
        </div>
      )}

      {stage === 'completion' && (
        <div className="space-y-4">
          <div className="rounded-lg border border-green-500/25 bg-green-500/[0.06] px-3 py-2.5 text-sm font-semibold text-green-400">
            Inspection recorded successfully
          </div>

          <h2 className="text-lg font-bold text-white">Complete Work Order</h2>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Work Performed</p>
            <div className="flex flex-wrap gap-2">
              {workTypes.map((t) => (
                <button key={t} onClick={() => toggleWorkType(t)} className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${workPerformed.includes(t) ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300' : 'border-white/10 text-slate-400'}`}>
                  {t.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Silt Removed (kg)</p>
              <input type="number" value={siltRemoved} onChange={(e) => setSiltRemoved(Number(e.target.value))} className="w-full rounded-lg border border-white/10 bg-white/[0.02] p-2.5 text-sm text-white" />
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Volume (m³)</p>
              <input type="number" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full rounded-lg border border-white/10 bg-white/[0.02] p-2.5 text-sm text-white" />
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Notes</p>
            <textarea value={completionNotes} onChange={(e) => setCompletionNotes(e.target.value)} rows={3} className="w-full rounded-lg border border-white/10 bg-white/[0.02] p-3 text-sm text-slate-200 placeholder:text-slate-600" placeholder="Work summary..." />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 bg-white/[0.02] py-4 text-xs text-slate-400">
              <Camera size={14} /> Before photo
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 bg-white/[0.02] py-4 text-xs text-slate-400">
              <Camera size={14} /> After photo
            </button>
          </div>

          <Button fullWidth onClick={handleComplete}>Complete Task</Button>
        </div>
      )}

      {stage === 'done' && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15 text-green-400">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="mt-4 text-lg font-bold text-white">Work order completed.</h2>
          <p className="mt-1 text-sm text-slate-400">DrainTwin will update the asset history.</p>
          <Button className="mt-6" onClick={() => navigate('/worker')}>Back to Home</Button>
        </div>
      )}
    </div>
  )
}
