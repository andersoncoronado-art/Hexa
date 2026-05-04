import { Users, ShieldCheck, Activity, TrendingUp, ArrowUpRight, Clock, Zap } from 'lucide-react'
import { useUsers } from '@/modules/user/adapters/user.hooks'
import { Card, Badge, Progress, Skeleton } from '@/shared/ui'

export function AdminDashboardPage() {
  const { data, isLoading } = useUsers()
  const total = data?.total ?? 0

  const stats = [
    {
      label: 'Usuarios totales', value: String(total), icon: Users,
      trend: '+12%', trendUp: true,
      bg: 'rgb(var(--p-50))', color: 'rgb(var(--p-600))',
      desc: 'vs mes anterior',
    },
    {
      label: 'Roles activos', value: '2', icon: ShieldCheck,
      trend: 'Estable', trendUp: null,
      bg: '#ede9fe', color: '#7c3aed', desc: 'admin, user',
    },
    {
      label: 'Sesiones hoy', value: '—', icon: Activity,
      trend: '—', trendUp: null,
      bg: '#ecfdf5', color: '#059669', desc: 'próximamente',
    },
    {
      label: 'Actividad (7d)', value: '—', icon: TrendingUp,
      trend: '—', trendUp: null,
      bg: '#fef9c3', color: '#ca8a04', desc: 'próximamente',
    },
  ]

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-[rgb(var(--dark-text))]">Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-[rgb(var(--dark-text2))] mt-1">
              Resumen del sistema — {new Date().toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
          <Badge variant="success" dot>Sistema operativo</Badge>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} height="108px" className="rounded-2xl" />)
          : stats.map(s => {
              const Icon = s.icon
              return (
                <Card key={s.label} padding="md" className="group hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: s.bg }}>
                      <Icon size={18} style={{ color: s.color }} />
                    </div>
                    {s.trendUp !== null && (
                      <span className={`text-xs font-medium flex items-center gap-0.5 ${s.trendUp ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {s.trendUp && <ArrowUpRight size={12} />}{s.trend}
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-[rgb(var(--dark-text))]">{s.value}</p>
                  <p className="text-sm font-medium text-slate-600 dark:text-[rgb(var(--dark-text2))] mt-0.5">{s.label}</p>
                  <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))] mt-0.5">{s.desc}</p>
                </Card>
              )
            })
        }
      </div>

      {/* Grid content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Activity */}
        <Card padding="none" className="lg:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
            <div className="flex items-center gap-2">
              <Activity size={15} className="text-slate-400" />
              <h2 className="font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))] text-sm">Actividad reciente</h2>
            </div>
            <Badge variant="slate">En breve</Badge>
          </div>
          <div className="flex flex-col items-center justify-center py-16 text-slate-300 dark:text-[rgb(var(--dark-muted))]">
            <Zap size={32} className="mb-3 opacity-40" />
            <p className="text-sm">Los eventos se mostrarán aquí</p>
          </div>
        </Card>

        {/* Quick stats panel */}
        <div className="space-y-4">
          <Card padding="md">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={14} className="text-slate-400" />
              <h3 className="text-sm font-semibold text-slate-700 dark:text-[rgb(var(--dark-text))]">Uso del sistema</h3>
            </div>
            <div className="space-y-3">
              <Progress label="Usuarios activos" value={total > 0 ? 100 : 0} showValue variant="primary" />
              <Progress label="Almacenamiento" value={12} showValue variant="warning" />
              <Progress label="API requests" value={45} showValue variant="primary" />
            </div>
          </Card>

          <Card padding="md">
            <div className="flex items-center gap-2 mb-4">
              <Users size={14} className="text-slate-400" />
              <h3 className="text-sm font-semibold text-slate-700 dark:text-[rgb(var(--dark-text))]">Distribución de roles</h3>
            </div>
            <div className="space-y-2">
              {[
                { role: 'Admin', pct: 30, color: 'primary' as const },
                { role: 'User',  pct: 70, color: 'success' as const },
              ].map(r => (
                <div key={r.role} className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))] w-10">{r.role}</span>
                  <Progress value={r.pct} variant={r.color} className="flex-1" size="xs" />
                  <span className="text-xs text-slate-400 w-8 text-right">{r.pct}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
