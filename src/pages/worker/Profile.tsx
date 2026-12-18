import { HardHat, MapPin, Phone, Mail } from 'lucide-react'
import { currentWorker } from '../../data/workers'

export default function WorkerProfile() {
  return (
    <div className="px-4 py-5">
      <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
          <HardHat size={28} />
        </div>
        <h1 className="mt-3 text-lg font-bold text-white">{currentWorker.name}</h1>
        <p className="text-xs text-slate-400">Municipal Field Worker</p>
        <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-1 text-[10px] font-semibold text-green-400">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> ON DUTY
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3.5 text-sm text-slate-300">
          <MapPin size={15} className="text-cyan-400" /> Assigned ward: {currentWorker.ward}
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3.5 text-sm text-slate-300">
          <Phone size={15} className="text-cyan-400" /> +91 98XXX XXXXX
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3.5 text-sm text-slate-300">
          <Mail size={15} className="text-cyan-400" /> rajesh.kumar@pmc.gov.in
        </div>
      </div>

      <p className="mt-6 text-center text-[10px] text-slate-600">DrainTwin AI · Field Operations · Prototype Mode</p>
    </div>
  )
}
