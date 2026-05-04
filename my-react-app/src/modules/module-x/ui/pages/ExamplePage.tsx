/**
 * ExamplePage — página CRUD de referencia.
 *
 * Muestra el patrón completo del proyecto:
 *   Entity → API adapter → React Query hooks → UI
 *
 * Para crear tu propio módulo:
 *   1. Copia la carpeta `modules/module-x/` completa.
 *   2. Renombra "module-x" / "ModuleX" a tu dominio.
 *   3. Define tus campos en `domain/<tu-modulo>.entity.ts`.
 *   4. Ajusta el endpoint en `adapters/<tu-modulo>.api.ts`.
 *   5. Registra la ruta en `app/router.tsx`.
 *   6. Agrega la página a `app/pages.registry.ts`.
 */
import { useState } from 'react'
import { Plus, Pencil, Trash2, X, Check, Search, BookOpen } from 'lucide-react'
import {
  useModuleXList,
  useCreateModuleX,
  useUpdateModuleX,
  useDeleteModuleX,
} from '../../use-cases/module-x.hooks'
import type { ModuleX } from '../../domain/module-x.entity'
import type { CreateModuleXDto } from '../../adapters/module-x.api'

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface FormState { title: string; description: string; status: 'active' | 'inactive' }
const EMPTY: FormState = { title: '', description: '', status: 'active' }

// ─── Subcomponentes ───────────────────────────────────────────────────────────

function InlineForm({
  initial = EMPTY,
  onSave,
  onCancel,
  loading,
}: {
  initial?: FormState
  onSave: (v: FormState) => void
  onCancel: () => void
  loading: boolean
}) {
  const [form, setForm] = useState<FormState>(initial)
  const set = (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(p => ({ ...p, [k]: e.target.value }))

  return (
    <form
      onSubmit={e => { e.preventDefault(); onSave(form) }}
      className="bg-slate-50 dark:bg-[rgb(var(--dark-surface2))] border border-slate-200
                 dark:border-[rgb(var(--dark-border))] rounded-xl p-4 space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-[rgb(var(--dark-muted))]">
            Título *
          </label>
          <input
            value={form.title}
            onChange={set('title')}
            placeholder="Nombre del ítem"
            required
            className="w-full"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-[rgb(var(--dark-muted))]">
            Estado
          </label>
          <select value={form.status} onChange={set('status')} className="w-full">
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
          </select>
        </div>
        <div className="sm:col-span-2 space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-[rgb(var(--dark-muted))]">
            Descripción
          </label>
          <textarea
            value={form.description}
            onChange={set('description')}
            placeholder="Descripción opcional…"
            rows={2}
            className="w-full resize-none"
          />
        </div>
      </div>
      <div className="flex gap-2 justify-end pt-1">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="btn-ghost px-3 py-1.5 text-xs rounded-lg"
        >
          <X size={13} /> Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary px-3 py-1.5 text-xs rounded-lg"
        >
          <Check size={13} /> {loading ? 'Guardando…' : initial.title ? 'Guardar' : 'Crear'}
        </button>
      </div>
    </form>
  )
}

// ─── Página principal ─────────────────────────────────────────────────────────

export function ExamplePage() {
  const [search, setSearch]     = useState('')
  const [showCreate, setCreate] = useState(false)
  const [editId, setEditId]     = useState<string | null>(null)

  const { data, isLoading, isError } = useModuleXList({ search: search || undefined })
  const createMx = useCreateModuleX()
  const updateMx = useUpdateModuleX()
  const deleteMx = useDeleteModuleX()

  const items = data?.data ?? []

  const handleCreate = async (form: FormState) => {
    await createMx.mutateAsync(form as CreateModuleXDto)
    setCreate(false)
  }

  const handleUpdate = async (id: string, form: FormState) => {
    await updateMx.mutateAsync({ id, dto: form })
    setEditId(null)
  }

  const handleDelete = (item: ModuleX) => {
    if (!confirm(`¿Eliminar "${item.title}"?`)) return
    deleteMx.mutate(item.id)
  }

  return (
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="page-title">Módulo Ejemplo</h1>
          <p className="page-subtitle">
            CRUD de referencia — copia esta carpeta para crear nuevos módulos
          </p>
        </div>
        <button
          onClick={() => { setCreate(v => !v); setEditId(null) }}
          className="btn-primary text-xs px-3 py-1.5 rounded-lg flex-shrink-0"
        >
          {showCreate ? <X size={13} /> : <Plus size={13} />}
          {showCreate ? 'Cancelar' : 'Nuevo ítem'}
        </button>
      </div>

      {/* Formulario de creación */}
      {showCreate && (
        <InlineForm
          onSave={handleCreate}
          onCancel={() => setCreate(false)}
          loading={createMx.isPending}
        />
      )}

      {/* Buscador */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar ítems…"
          className="w-full pl-9"
        />
      </div>

      {/* Contenido */}
      <div className="card overflow-hidden w-full">
        {isLoading && (
          <div className="py-16 text-center text-sm text-slate-400 dark:text-[rgb(var(--dark-muted))]">
            Cargando…
          </div>
        )}

        {isError && (
          <div className="py-16 text-center">
            <p className="text-sm text-red-500 dark:text-red-400 font-medium">Error al cargar los datos</p>
            <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))] mt-1">
              Asegúrate de que el backend esté corriendo en{' '}
              <code className="font-mono bg-slate-100 dark:bg-[rgb(var(--dark-surface2))] px-1 rounded">
                localhost:3000
              </code>
            </p>
          </div>
        )}

        {!isLoading && !isError && items.length === 0 && (
          <div className="py-16 flex flex-col items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: 'rgb(var(--p-50))' }}
            >
              <BookOpen size={22} style={{ color: 'rgb(var(--p-400))' }} />
            </div>
            <p className="text-sm font-medium text-slate-600 dark:text-[rgb(var(--dark-text2))]">
              {search ? 'Sin resultados para esa búsqueda' : 'No hay ítems todavía'}
            </p>
            {!search && (
              <button
                onClick={() => setCreate(true)}
                className="btn-primary text-xs px-3 py-1.5 rounded-lg"
              >
                <Plus size={13} /> Crear primero
              </button>
            )}
          </div>
        )}

        {!isLoading && !isError && items.length > 0 && (
          <>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
                  {['Título', 'Descripción', 'Estado', ''].map(h => (
                    <th
                      key={h}
                      className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide
                                 text-slate-500 dark:text-[rgb(var(--dark-muted))]
                                 bg-slate-50 dark:bg-[rgb(var(--dark-surface2))]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <>
                    <tr
                      key={item.id}
                      className="border-b border-slate-50 dark:border-[rgb(var(--dark-border)/0.4)]
                                 hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors group"
                    >
                      <td className="px-5 py-3.5 font-medium text-slate-800 dark:text-[rgb(var(--dark-text))]">
                        {item.title}
                      </td>
                      <td className="px-5 py-3.5 text-slate-500 dark:text-[rgb(var(--dark-text2))] max-w-xs truncate">
                        {item.description || '—'}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium
                            ${item.status === 'active'
                              ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${item.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                          {item.status === 'active' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setEditId(editId === item.id ? null : item.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-[rgb(var(--dark-text))]
                                       hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
                            title="Editar"
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            onClick={() => handleDelete(item)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-500
                                       hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {editId === item.id && (
                      <tr key={`edit-${item.id}`} className="bg-slate-50 dark:bg-[rgb(var(--dark-bg))]">
                        <td colSpan={4} className="px-5 py-4">
                          <InlineForm
                            initial={{ title: item.title, description: item.description, status: item.status }}
                            onSave={form => handleUpdate(item.id, form)}
                            onCancel={() => setEditId(null)}
                            loading={updateMx.isPending}
                          />
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
            <div className="px-5 py-3 border-t border-slate-100 dark:border-[rgb(var(--dark-border))]">
              <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))]">
                {items.length} de {data?.total ?? items.length} registros
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
