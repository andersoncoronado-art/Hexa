import { Activity, Clock, Star, CheckCircle } from 'lucide-react'
import { useAuthStore } from '@/shared/store/auth.store'

export function UserDashboardPage() {
  const { user } = useAuthStore()

  const stats = [
    { label: 'Actividad reciente', value: '0', icon: Activity, bg: 'rgb(var(--p-50))',  color: 'rgb(var(--p-600))' },
    { label: 'Tiempo en plataforma', value: '0h', icon: Clock, bg: '#ecfdf5', color: '#059669' },
    { label: 'Favoritos', value: '0', icon: Star, bg: '#fef9c3', color: '#ca8a04' },
    { label: 'Tareas completadas', value: '0', icon: CheckCircle, bg: '#ede9fe', color: '#7c3aed' },
  ]

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Bienvenido, {user?.name} 👋</h1>
        <p className="page-subtitle">Aquí tienes un resumen de tu actividad</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="stat-card flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: s.bg }}
              >
                <Icon size={22} style={{ color: s.color }} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{s.value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="card p-5">
        <h2 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Tu actividad</h2>
        <div className="flex flex-col items-center justify-center py-12 text-slate-400 dark:text-slate-600">
          <Activity size={32} className="mb-2 opacity-40" />
          <p className="text-sm">Sin actividad registrada aún</p>
        </div>
      </div>
    </div>
  )
}
