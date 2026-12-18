import { Component, ErrorInfo, ReactNode } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  message: string
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected application error' }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('DrainTwin ErrorBoundary caught:', error, info)
  }

  private handleResetDemo = () => {
    try {
      localStorage.removeItem('draintwin-storage-v1')
    } catch {
      // ignore storage errors
    }
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-navy-950 p-6 text-slate-100">
          <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-navy-900 p-6 text-center shadow-xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/15 text-red-400">
              <AlertTriangle size={24} />
            </div>
            <h1 className="text-lg font-bold text-white">Something went wrong</h1>
            <p className="mt-2 text-sm text-slate-400">{this.state.message}</p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => window.location.reload()}
                className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/5"
              >
                Reload Page
              </button>
              <button
                onClick={this.handleResetDemo}
                className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-500"
              >
                <RotateCcw size={13} /> Reset &amp; Go Home
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
