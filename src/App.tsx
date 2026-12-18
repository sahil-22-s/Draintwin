import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ui/ErrorBoundary'
import Landing from './pages/Landing'
import AdminLayout from './components/layout/AdminLayout'
import WorkerLayout from './components/layout/WorkerLayout'

const Citizen = lazy(() => import('./pages/Citizen'))

const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const Network = lazy(() => import('./pages/admin/Network'))
const RiskAnalysis = lazy(() => import('./pages/admin/RiskAnalysis'))
const DigitalTwin = lazy(() => import('./pages/admin/DigitalTwin'))
const Interventions = lazy(() => import('./pages/admin/Interventions'))
const Sensors = lazy(() => import('./pages/admin/Sensors'))
const Rainfall = lazy(() => import('./pages/admin/Rainfall'))
const Reports = lazy(() => import('./pages/admin/Reports'))
const Settings = lazy(() => import('./pages/admin/Settings'))

const WorkerDashboard = lazy(() => import('./pages/worker/Dashboard'))
const WorkerMap = lazy(() => import('./pages/worker/Map'))
const WorkerTasks = lazy(() => import('./pages/worker/Tasks'))
const TaskDetails = lazy(() => import('./pages/worker/TaskDetails'))
const WorkerReports = lazy(() => import('./pages/worker/Reports'))
const WorkerProfile = lazy(() => import('./pages/worker/Profile'))

function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-navy-950 text-slate-400">
      <div className="flex items-center gap-3 text-sm font-medium">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
        Loading view...
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/citizen" element={<Citizen />} />

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="network" element={<Network />} />
              <Route path="risk" element={<RiskAnalysis />} />
              <Route path="digital-twin" element={<DigitalTwin />} />
              <Route path="interventions" element={<Interventions />} />
              <Route path="sensors" element={<Sensors />} />
              <Route path="rainfall" element={<Rainfall />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            <Route path="/worker" element={<WorkerLayout />}>
              <Route index element={<WorkerDashboard />} />
              <Route path="map" element={<WorkerMap />} />
              <Route path="tasks" element={<WorkerTasks />} />
              <Route path="task/:id" element={<TaskDetails />} />
              <Route path="reports" element={<WorkerReports />} />
              <Route path="profile" element={<WorkerProfile />} />
            </Route>

            <Route path="*" element={<Landing />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
