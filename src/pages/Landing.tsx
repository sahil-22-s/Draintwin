import { useNavigate } from 'react-router-dom'
import { Building2, HardHat, Droplets, ArrowRight, FlaskConical, UserRound } from 'lucide-react'
import { useAppStore } from '../context/AppStore'

export default function Landing() {
  const navigate = useNavigate()
  const setRole = useAppStore((s) => s.setRole)

  const go = (role: 'admin' | 'worker' | 'citizen') => {
    setRole(role)
    navigate(role === 'admin' ? '/admin' : role === 'worker' ? '/worker' : '/citizen')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy-950 text-slate-100">
      {/* ambient network background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]">
        <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          {[...Array(9)].map((_, i) => (
            <path
              key={i}
              d={`M ${i * 130 - 60} 0 L ${i * 130 + 60} 250 L ${i * 130 - 40} 480 L ${i * 130 + 100} 800`}
              stroke="url(#lineGrad)"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="6 10"
              className="animate-flow"
            />
          ))}
          {[...Array(14)].map((_, i) => (
            <circle key={`c${i}`} cx={(i * 971) % 1200} cy={(i * 653) % 800} r="3" fill="#22d3ee" opacity="0.6" />
          ))}
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/70 to-navy-950" />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center px-6 py-14">
        <div className="mb-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
          <FlaskConical size={12} className="text-cyan-400" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">Prototype Mode · SIH Demonstration</span>
        </div>

        <div className="mb-2 flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 shadow-glow">
            <Droplets size={22} />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">DRAINTWIN AI</h1>
        </div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">Predict. Prioritize. Prevent.</p>
        <p className="mt-1 text-xs text-slate-500">AI-powered Urban Drainage Intelligence</p>

        <h2 className="mt-10 max-w-2xl text-center text-3xl font-bold leading-tight text-white sm:text-4xl">
          Predict waterlogging <span className="text-cyan-400">before it happens.</span>
        </h2>
        <p className="mt-4 max-w-xl text-center text-sm text-slate-400 sm:text-base">
          Turn drainage data, rainfall forecasts and digital-twin simulation into prioritized municipal action.
        </p>

        <p className="mt-14 text-xs font-semibold uppercase tracking-wider text-slate-500">Select your access role</p>

        <div className="mt-5 grid w-full max-w-5xl gap-5 md:grid-cols-3">
          <button
            onClick={() => go('admin')}
            className="group relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-b from-cyan-500/[0.08] to-transparent p-6 text-left transition-all hover:border-cyan-500/50 hover:-translate-y-0.5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
              <Building2 size={22} />
            </div>
            <h3 className="text-lg font-bold text-white">Administrator</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Monitor the complete city drainage network, analyze risk, manage priorities and configure the digital twin.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-cyan-400">
              Enter Admin Dashboard <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            onClick={() => go('worker')}
            className="group relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-b from-amber-500/[0.08] to-transparent p-6 text-left transition-all hover:border-amber-500/50 hover:-translate-y-0.5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
              <HardHat size={22} />
            </div>
            <h3 className="text-lg font-bold text-white">Municipal Worker</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              View assigned field tasks, inspect drains, update work status and report ground conditions.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-amber-400">
              Enter Worker Dashboard <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          <button
            onClick={() => go('citizen')}
            className="group relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-emerald-500/[0.08] to-transparent p-6 text-left transition-all hover:border-emerald-500/50 hover:-translate-y-0.5"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <UserRound size={22} />
            </div>
            <h3 className="text-lg font-bold text-white">Citizen</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Report waterlogging, blocked drains or silt with your location and photo, then track the response.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-400">
              Report a Problem <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>

        <p className="mt-16 max-w-lg text-center text-xs leading-relaxed text-slate-600">
          DrainTwin doesn't just predict where waterlogging may happen — it tells the municipality what to do, where to
          do it, and which intervention should happen first.
        </p>
      </div>
    </div>
  )
}
