import { useState } from 'react'
import { Search, Users, UserCheck, UserX, Shield, Plus, Pencil, Trash2, X, Check, ChevronDown } from 'lucide-react'
import { useUsers, useDeleteUser, useCreateUser, useUpdateUser } from '@/modules/user/adapters/user.hooks'
import type { User, UserRole, UserStatus } from '@/modules/user/domain/user.entity'
import { Badge, Avatar, Spinner } from '@/shared/ui'

const ROLE_LABELS: Record<string, string> = { admin: 'Administrador', user: 'Usuario' }
const STATUS_LABELS: Record<string, string> = { active: 'Activo', inactive: 'Inactivo', suspended: 'Suspendido' }

type FormMode = 'create' | 'edit'

interface UserForm {
  name: string
  email: string
  role: UserRole
  status: UserStatus
  password?: string
}

const emptyForm: UserForm = { name: '', email: '', role: 'user', status: 'active', password: '' }

function StatusBadge({ status }: { status: UserStatus }) {
  const map: Record<UserStatus, string> = {
    active:    'badge-green',
    inactive:  'badge-slate',
    suspended: 'badge-red',
  }
  return (
    <span className={`badge ${map[status]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current inline-block mr-1" />
      {STATUS_LABELS[status]}
    </span>
  )
}

function InlineForm({
  mode, initial, onSave, onCancel, loading,
}: {
  mode: FormMode
  initial: UserForm
  onSave: (form: UserForm) => void
  onCancel: () => void
  loading: boolean
}) {
  const [form, setForm] = useState<UserForm>(initial)
  const set = (key: keyof UserForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }))

  return (
    <div className="edit-row">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
        <div>
          <label className="form-label block mb-1">Nombre</label>
          <input value={form.name} onChange={set('name')} placeholder="Nombre completo" className="w-full" />
        </div>
        <div>
          <label className="form-label block mb-1">Email</label>
          <input value={form.email} onChange={set('email')} type="email" placeholder="email@ejemplo.com" className="w-full" />
        </div>
        {mode === 'create' && (
          <div>
            <label className="form-label block mb-1">Contraseña</label>
            <input value={form.password ?? ''} onChange={set('password')} type="password" placeholder="••••••••" className="w-full" />
          </div>
        )}
        <div>
          <label className="form-label block mb-1">Rol</label>
          <select value={form.role} onChange={set('role')} className="w-full">
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </div>
        <div>
          <label className="form-label block mb-1">Estado</label>
          <select value={form.status} onChange={set('status')} className="w-full">
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
            <option value="suspended">Suspendido</option>
          </select>
        </div>
      </div>
      <div className="flex items-center gap-2 justify-end">
        <button
          onClick={onCancel}
          className="btn btn-ghost text-xs px-3 py-1.5"
          disabled={loading}
        >
          <X size={13} /> Cancelar
        </button>
        <button
          onClick={() => onSave(form)}
          disabled={loading || !form.name || !form.email}
          className="btn btn-primary text-xs px-4 py-1.5"
          style={{ backgroundColor: 'rgb(var(--p-600))' }}
        >
          {loading ? <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                   : <Check size={13} />}
          {mode === 'create' ? 'Crear usuario' : 'Guardar cambios'}
        </button>
      </div>
    </div>
  )
}

export function AdminUsersPage() {
  const [search, setSearch]         = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [editingId, setEditingId]   = useState<string | null>(null)

  const { data, isLoading } = useUsers({ search: search || undefined, role: roleFilter || undefined })
  const deleteUser  = useDeleteUser()
  const createUser  = useCreateUser()
  const updateUser  = useUpdateUser()

  const users = data?.data ?? []
  const total = data?.total ?? 0

  const handleCreate = async (form: UserForm) => {
    if (!form.password) return
    await createUser.mutateAsync({ name: form.name, email: form.email, role: form.role, password: form.password })
    setShowCreate(false)
  }

  const handleUpdate = async (id: string, form: UserForm) => {
    await updateUser.mutateAsync({ id, dto: { name: form.name, email: form.email, role: form.role, status: form.status } })
    setEditingId(null)
  }

  const handleDelete = async (u: User) => {
    if (!confirm(`¿Eliminar a ${u.name}?`)) return
    await deleteUser.mutateAsync(u.id)
  }

  const summaryCards = [
    { icon: Users,     label: 'Total',           value: total,                                          color: 'rgb(var(--p-600))',  bg: 'rgb(var(--p-50))' },
    { icon: UserCheck, label: 'Administradores',  value: users.filter(u => u.role === 'admin').length,  color: '#7c3aed',            bg: '#f5f3ff' },
    { icon: UserX,     label: 'Usuarios base',    value: users.filter(u => u.role === 'user').length,   color: '#0891b2',            bg: '#ecfeff' },
  ]

  return (
    <div className="w-full space-y-5">
      {/* ── Header ────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">Usuarios</h1>
          <p className="page-subtitle">
            {total} usuario{total !== 1 ? 's' : ''} registrado{total !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => { setShowCreate(v => !v); setEditingId(null) }}
          className="btn btn-primary self-start sm:self-auto"
          style={{ backgroundColor: 'rgb(var(--p-600))' }}
        >
          <Plus size={14} />
          {showCreate ? 'Cancelar' : 'Nuevo usuario'}
        </button>
      </div>

      {/* ── Create form (inline) ───────────────────────────────── */}
      {showCreate && (
        <InlineForm
          mode="create"
          initial={emptyForm}
          onSave={handleCreate}
          onCancel={() => setShowCreate(false)}
          loading={createUser.isPending}
        />
      )}

      {/* ── Summary cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {summaryCards.map(s => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: s.bg }}
            >
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-[rgb(var(--dark-text))] leading-none">
                {s.value}
              </p>
              <p className="text-xs text-slate-500 dark:text-[rgb(var(--dark-text2))] mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filters ───────────────────────────────────────────── */}
      <div className="card p-3 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[rgb(var(--dark-muted))] pointer-events-none" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nombre o email…"
            className="w-full pl-9"
          />
        </div>
        <div className="relative sm:w-48">
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="w-full appearance-none pr-8"
          >
            <option value="">Todos los roles</option>
            <option value="admin">Administrador</option>
            <option value="user">Usuario</option>
          </select>
          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* ── Table ─────────────────────────────────────────────── */}
      <div className="card overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: 'rgb(var(--p-50))' }}
            >
              <Users size={24} style={{ color: 'rgb(var(--p-400))' }} />
            </div>
            <div className="text-center">
              <p className="font-semibold text-slate-700 dark:text-[rgb(var(--dark-text))]">Sin usuarios</p>
              <p className="text-sm text-slate-400 dark:text-[rgb(var(--dark-text2))] mt-1">
                Crea el primer usuario con el botón de arriba
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs font-semibold uppercase tracking-wide
                                 bg-slate-50 dark:bg-[rgb(var(--dark-surface2))]
                                 border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
                    {['Usuario', 'Email', 'Rol', 'Estado', ''].map(h => (
                      <th
                        key={h}
                        className="px-5 py-3.5 text-slate-500 dark:text-[rgb(var(--dark-text2))] font-semibold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-[rgb(var(--dark-border))]">
                  {users.map(u => (
                    <>
                      <tr
                        key={u.id}
                        className="hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors group"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <Avatar name={u.name} size="sm" />
                            <div>
                              <p className="font-medium text-slate-900 dark:text-[rgb(var(--dark-text))]">
                                {u.name}
                              </p>
                              <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))] font-mono">
                                #{String(u.id).slice(0, 8)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-slate-600 dark:text-[rgb(var(--dark-text2))]">
                          {u.email}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium
                                           text-slate-600 dark:text-[rgb(var(--dark-text2))]">
                            <Shield size={11} className="text-slate-400 dark:text-[rgb(var(--dark-muted))]" />
                            {ROLE_LABELS[u.role] ?? u.role}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={u.status} />
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => { setEditingId(u.id); setShowCreate(false) }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-[rgb(var(--dark-text))]
                                         hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
                              title="Editar"
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              onClick={() => handleDelete(u)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500
                                         hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                              title="Eliminar"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {/* Inline edit row */}
                      {editingId === u.id && (
                        <tr key={`edit-${u.id}`}>
                          <td colSpan={5} className="px-4 py-3 bg-slate-50 dark:bg-[rgb(var(--dark-surface2))]">
                            <InlineForm
                              mode="edit"
                              initial={{ name: u.name, email: u.email, role: u.role, status: u.status }}
                              onSave={(form) => handleUpdate(u.id, form)}
                              onCancel={() => setEditingId(null)}
                              loading={updateUser.isPending}
                            />
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 border-t border-slate-50 dark:border-[rgb(var(--dark-border))] flex items-center justify-between">
              <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))]">
                Mostrando {users.length} de {total} usuarios
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
