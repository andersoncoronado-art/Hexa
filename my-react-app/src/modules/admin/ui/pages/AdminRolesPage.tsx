import { useState } from 'react'
import { Plus, ShieldCheck, Check, Save } from 'lucide-react'
import { Badge, Button } from '@/shared/ui'

interface Permission { module: string; action: string; label: string }

const PERMISSIONS: Permission[] = [
  { module: 'usuarios',   action: 'read',   label: 'Ver usuarios' },
  { module: 'usuarios',   action: 'create', label: 'Crear' },
  { module: 'usuarios',   action: 'update', label: 'Editar' },
  { module: 'usuarios',   action: 'delete', label: 'Eliminar' },
  { module: 'roles',      action: 'read',   label: 'Ver roles' },
  { module: 'roles',      action: 'create', label: 'Crear' },
  { module: 'roles',      action: 'update', label: 'Editar' },
  { module: 'roles',      action: 'delete', label: 'Eliminar' },
  { module: 'admin',      action: 'read',   label: 'Panel admin' },
  { module: 'perfil',     action: 'read',   label: 'Ver perfil' },
  { module: 'perfil',     action: 'update', label: 'Editar perfil' },
]

const MODULES = [...new Set(PERMISSIONS.map(p => p.module))]

const ROLES = [
  { id: 'admin', name: 'Administrador', color: 'text-red-600 bg-red-50 dark:bg-red-900/20' },
  { id: 'user',  name: 'Usuario',       color: 'text-slate-600 bg-slate-100 dark:bg-slate-700' },
]

type PermSet = Record<string, Set<string>>

const INITIAL: PermSet = {
  admin: new Set(PERMISSIONS.map(p => `${p.module}:${p.action}`)),
  user:  new Set(['perfil:read', 'perfil:update']),
}

export function AdminRolesPage() {
  const [activeRole, setActiveRole] = useState('admin')
  const [perms, setPerms] = useState<PermSet>(INITIAL)
  const [saved, setSaved] = useState(false)

  const role = ROLES.find(r => r.id === activeRole)!
  const activePerms = perms[activeRole] ?? new Set<string>()
  const grouped = MODULES.map(mod => ({
    mod,
    items: PERMISSIONS.filter(p => p.module === mod),
  }))

  const toggle = (p: Permission) => {
    if (activeRole === 'admin') return
    const key = `${p.module}:${p.action}`
    setPerms(prev => {
      const next = new Set(prev[activeRole])
      next.has(key) ? next.delete(key) : next.add(key)
      return { ...prev, [activeRole]: next }
    })
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const totalGranted = activePerms.size
  const totalPerms   = PERMISSIONS.length
  const pct          = Math.round((totalGranted / totalPerms) * 100)

  return (
    <div>
      <div className="page-header flex items-start justify-between">
        <div>
          <h1 className="page-title">Roles y Permisos</h1>
          <p className="page-subtitle">Configura el control de acceso por rol</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">
            <Plus size={14} /> Nuevo rol
          </Button>
          <Button onClick={handleSave}>
            {saved ? <><Check size={14} /> Guardado</> : <><Save size={14} /> Guardar</>}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">

        {/* ── Role list ─────────────────────────────────────────── */}
        <div className="xl:col-span-1 space-y-2">
          {ROLES.map(r => {
            const rPerms = perms[r.id] ?? new Set<string>()
            return (
              <button
                key={r.id}
                onClick={() => setActiveRole(r.id)}
                className={`
                  w-full text-left rounded-xl border-2 p-4 transition-all duration-150
                  ${activeRole === r.id
                    ? 'bg-[rgb(var(--p-50))] dark:bg-[rgb(var(--dark-surface2))]'
                    : 'bg-white dark:bg-[rgb(var(--dark-surface))] border-slate-200 dark:border-[rgb(var(--dark-border))] hover:border-slate-300 dark:hover:border-[rgb(var(--dark-hover))]'
                  }
                `}
                style={activeRole === r.id ? { borderColor: 'rgb(var(--p-600))' } : {}}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${r.color}`}>
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-800 dark:text-[rgb(var(--dark-text))]">{r.name}</p>
                    <p className="text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))]">
                      {r.id === 'admin' ? 'Todos los permisos' : `${rPerms.size} permisos`}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}

          <div className="card p-4 mt-2">
            <p className="text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))] leading-relaxed">
              <span className="font-medium text-slate-700 dark:text-[rgb(var(--dark-text))]">Tip:</span>{' '}
              {activeRole === 'admin'
                ? 'El rol administrador siempre tiene acceso completo.'
                : 'Haz clic en cada permiso para activarlo o desactivarlo.'}
            </p>
          </div>
        </div>

        {/* ── Permission matrix ─────────────────────────────────── */}
        <div className="xl:col-span-3">
          <div className="card overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-[rgb(var(--dark-border))] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${role.color}`}>
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))]">{role.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))]">
                    {activeRole === 'admin' ? 'Acceso completo a todos los módulos' : `${totalGranted} de ${totalPerms} permisos activos`}
                  </p>
                </div>
              </div>
              {activeRole !== 'admin' && (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold" style={{ color: 'rgb(var(--p-600))' }}>{pct}%</span>
                  <div className="w-28 h-2 rounded-full bg-slate-100 dark:bg-[rgb(var(--dark-border))] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: 'rgb(var(--p-500))' }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Grid */}
            <div className="divide-y divide-slate-100 dark:divide-[rgb(var(--dark-border))]">
              {grouped.map(({ mod, items }) => {
                const grantedCount = items.filter(p => activePerms.has(`${p.module}:${p.action}`)).length
                return (
                  <div key={mod} className="px-5 py-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-[rgb(var(--dark-text2))] capitalize">{mod}</h4>
                      <Badge variant={grantedCount === items.length ? 'success' : grantedCount > 0 ? 'warning' : 'slate'}>
                        {grantedCount}/{items.length}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {items.map(p => {
                        const key = `${p.module}:${p.action}`
                        const allowed = activePerms.has(key)
                        const isAdmin = activeRole === 'admin'
                        return (
                          <button
                            key={key}
                            onClick={() => toggle(p)}
                            disabled={isAdmin}
                            className={`
                              flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium
                              transition-all duration-150 text-left
                              ${isAdmin ? 'cursor-default' : 'cursor-pointer hover:scale-[1.02] active:scale-100'}
                              ${allowed
                                ? 'shadow-sm'
                                : 'bg-slate-50 dark:bg-[rgb(var(--dark-surface2))] text-slate-400 dark:text-[rgb(var(--dark-muted))]'
                              }
                            `}
                            style={allowed ? {
                              backgroundColor: 'rgb(var(--p-50))',
                              color: 'rgb(var(--p-700))',
                              boxShadow: '0 1px 3px rgb(var(--p-600) / 0.15)',
                            } : undefined}
                          >
                            <div className={`
                              w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-all
                              ${allowed
                                ? 'bg-[rgb(var(--p-600))]'
                                : 'border-2 border-slate-300 dark:border-[rgb(var(--dark-border))]'
                              }
                            `}
                            style={allowed ? { backgroundColor: 'rgb(var(--p-600))' } : undefined}
                            >
                              {allowed && <Check size={9} className="text-white" />}
                            </div>
                            {p.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
