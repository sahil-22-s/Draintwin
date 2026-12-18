import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Camera, CheckCircle2, Droplets, FileText, LocateFixed, MapPin, Send, ShieldCheck, UserRound, ArrowLeft, Clock3 } from 'lucide-react'
import { useAppStore } from '../context/AppStore'

const issueOptions = ['Waterlogging', 'Blocked Drain', 'Heavy Silt / Garbage', 'Damaged Drain', 'Other'] as const
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_IMAGE_BYTES = 5 * 1024 * 1024 // 5 MB

type Issue = typeof issueOptions[number]

export default function Citizen() {
  const navigate = useNavigate()
  const submitComplaint = useAppStore((s) => s.submitComplaint)
  const complaints = useAppStore((s) => s.complaints)
  const [issue, setIssue] = useState<Issue>('Waterlogging')
  const [location, setLocation] = useState('Ward 12 · Sample Road')
  const [description, setDescription] = useState('')
  const [severity, setSeverity] = useState<'Low' | 'Medium' | 'High'>('Medium')
  const [photoName, setPhotoName] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [formError, setFormError] = useState('')
  const [submittedId, setSubmittedId] = useState<string | null>(null)

  const useLocation = () => {
    if (!navigator.geolocation) return setLocation('Location unavailable — type your address or ward')
    navigator.geolocation.getCurrentPosition(
      (position) => setLocation(`Current location · ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`),
      () => setLocation('Location permission denied — type your address or ward')
    )
  }

  const handlePhotoChange = (file?: File) => {
    setPhotoError('')
    if (!file) {
      setPhotoName('')
      return
    }
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setPhotoError('Please select a JPG, PNG, or WebP image.')
      setPhotoName('')
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setPhotoError('Image must be 5 MB or smaller.')
      setPhotoName('')
      return
    }
    setPhotoName(file.name)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!location.trim()) {
      setFormError('Please enter a location or use GPS.')
      return
    }
    setFormError('')
    const complaint = submitComplaint({ issue, location, description, severity, photoName })
    setSubmittedId(complaint.id)
  }

  const latest = complaints.slice(0, 3)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950">
            <ArrowLeft size={17} /> Back
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600"><Droplets size={19} /></div>
            <div><div className="text-sm font-extrabold tracking-tight">DRAINTWIN AI</div><div className="text-[10px] uppercase tracking-widest text-slate-400">Citizen Portal</div></div>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"><ShieldCheck size={14}/> City support</div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <div className="grid gap-7 lg:grid-cols-[1.15fr_.85fr]">
          <section>
            <div className="mb-6">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-700"><MapPin size={13}/> Report a drainage problem</div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Help your city respond faster.</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Report waterlogging, blocked drains or heavy silt with a location. Your report can help municipal teams verify and prioritize action.</p>
            </div>

            {submittedId ? (
              <div className="rounded-3xl border border-emerald-200 bg-white p-7 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><CheckCircle2 size={26}/></div>
                <h2 className="mt-5 text-2xl font-bold">Report submitted</h2>
                <p className="mt-2 text-sm text-slate-500">Your complaint has been added to the DrainTwin municipal workflow.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4"><div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Complaint ID</div><div className="mt-1 font-mono text-lg font-bold text-slate-800">{submittedId}</div></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Status</div><div className="mt-1 font-bold text-amber-600">Submitted · Awaiting review</div></div>
                </div>
                <button onClick={() => { setSubmittedId(null); setDescription(''); setPhotoName('') }} className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">Report another issue</button>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <div className="mb-6 flex items-center justify-between"><div><h2 className="text-lg font-bold">Complaint details</h2><p className="text-xs text-slate-400">Takes less than a minute</p></div><FileText className="text-cyan-500" size={21}/></div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">What is the problem?</label>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {issueOptions.map((option) => <button type="button" key={option} onClick={() => setIssue(option)} className={`rounded-xl border px-3 py-3 text-left text-sm font-semibold transition ${issue === option ? 'border-cyan-500 bg-cyan-50 text-cyan-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}><AlertTriangle size={15} className="mr-2 inline"/>{option}</button>)}
                </div>

                <label className="mt-6 block text-xs font-bold uppercase tracking-wider text-slate-500">Location</label>
                <div className="mt-2 flex gap-2">
                  <div className="flex min-h-11 flex-1 items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-cyan-400 focus-within:bg-white">
                    <MapPin size={16} className="mr-2 shrink-0 text-cyan-600"/>
                    <input
                      type="text"
                      value={location}
                      maxLength={120}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter ward, road, or landmark"
                      className="w-full bg-transparent text-sm text-slate-700 outline-none"
                    />
                  </div>
                  <button type="button" onClick={useLocation} className="rounded-xl border border-cyan-200 bg-cyan-50 px-3 text-cyan-700 hover:bg-cyan-100" title="Use current location"><LocateFixed size={18}/></button>
                </div>
                {formError && <p className="mt-1.5 text-xs font-semibold text-red-600">{formError}</p>}
                <p className="mt-2 text-[11px] text-slate-400">Type a location or click the GPS button to auto-fill coordinates.</p>

                <label className="mt-6 block text-xs font-bold uppercase tracking-wider text-slate-500">Severity</label>
                <div className="mt-2 flex gap-2">{(['Low','Medium','High'] as const).map((s) => <button type="button" key={s} onClick={() => setSeverity(s)} className={`rounded-full px-4 py-2 text-xs font-bold ${severity === s ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500'}`}>{s}</button>)}</div>

                <label className="mt-6 block text-xs font-bold uppercase tracking-wider text-slate-500">Photo</label>
                <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 hover:bg-slate-100"><Camera size={20} className="text-cyan-600"/><div><div className="text-sm font-semibold">Add a photo</div><div className="text-xs text-slate-400">JPG, PNG or WebP (max 5 MB)</div></div><input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => handlePhotoChange(e.target.files?.[0])}/>{photoName && <span className="ml-auto max-w-32 truncate text-xs font-semibold text-emerald-600">{photoName}</span>}</label>
                {photoError && <p className="mt-1.5 text-xs font-semibold text-red-600">{photoError}</p>}

                <div className="mt-6 flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">Description</label>
                  <span className="text-[11px] text-slate-400">{description.length}/500</span>
                </div>
                <textarea value={description} maxLength={500} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Tell us what you noticed..." className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-cyan-400" />

                <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-cyan-700"><Send size={17}/> Submit report</button>
              </form>
            )}
          </section>

          <aside>
            <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg">
              <div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300"><Droplets size={22}/></div><div><div className="font-bold">How your report helps</div><div className="text-xs text-slate-400">Citizen → Municipality → Action</div></div></div>
              <div className="mt-6 space-y-5">
                {['Your location is linked to the nearby drainage network.', 'Admin teams review the report and can create a work order.', 'Field workers inspect the site and update the drain condition.', 'Verified field data feeds back into future risk analysis.'].map((text, i) => <div key={text} className="flex gap-3"><div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-cyan-300">{i+1}</div><p className="text-sm leading-5 text-slate-300">{text}</p></div>)}
              </div>
            </div>

            <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between"><h3 className="font-bold">Recent reports</h3><Clock3 size={17} className="text-slate-400"/></div>
              <div className="mt-4 space-y-3">
                {latest.length ? latest.map((c) => <div key={c.id} className="rounded-2xl bg-slate-50 p-3"><div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-700">{c.id}</span><span className="text-[10px] font-bold text-amber-600">{c.status}</span></div><div className="mt-1 text-sm font-semibold">{c.issue}</div><div className="mt-1 text-xs text-slate-400">{c.location}</div></div>) : <p className="text-sm text-slate-400">Your submitted reports will appear here.</p>}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
