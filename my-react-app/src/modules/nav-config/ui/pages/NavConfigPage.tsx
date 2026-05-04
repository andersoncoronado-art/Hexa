import { useState } from 'react'
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext, sortableKeyboardCoordinates,
  useSortable, verticalListSortingStrategy, arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2, Plus, Check, X, FolderPlus, Save, ArrowRight } from 'lucide-react'
import { useNavStore, type NavGroup, type NavItem } from '@/shared/store/nav.store'
import { PAGES_REGISTRY, getPageMeta } from '@/app/pages.registry'
import { Button, Badge, Empty } from '@/shared/ui'

// ─── Sortable nav item ────────────────────────────────────────────────────────

function SortableNavItem({
  item, groupId, otherGroups, onRemove, onMove,
}: {
  item: NavItem
  groupId: string
  otherGroups: NavGroup[]
  onRemove: (groupId: string, itemId: string) => void
  onMove: (itemId: string, fromGroupId: string, toGroupId: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })
  const meta = getPageMeta(item.path)
  const Icon = meta.icon
  const [showMove, setShowMove] = useState(false)

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border transition-all
        bg-white dark:bg-[rgb(var(--dark-surface2))]
        border-slate-200 dark:border-[rgb(var(--dark-border))]
        ${isDragging ? 'opacity-50 shadow-2xl scale-[1.02] z-50' : 'shadow-sm hover:shadow-md'}`}
    >
      <button
        {...attributes} {...listeners}
        className="text-slate-300 dark:text-[rgb(var(--dark-border))] hover:text-slate-500 dark:hover:text-[rgb(var(--dark-text2))] cursor-grab active:cursor-grabbing p-0.5 flex-shrink-0 touch-none"
      >
        <GripVertical size={14} />
      </button>

      <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: 'rgb(var(--p-50))' }}>
        <Icon size={12} style={{ color: 'rgb(var(--p-600))' }} />
      </div>

      <span className="flex-1 text-sm text-slate-700 dark:text-[rgb(var(--dark-text))] font-medium truncate">{meta.label}</span>
      <span className="text-[10px] text-slate-400 dark:text-[rgb(var(--dark-muted))] font-mono hidden sm:block">{item.path}</span>

      {otherGroups.length > 0 && (
        <div className="relative">
          <button
            onClick={() => setShowMove(v => !v)}
            title="Mover a otro grupo"
            className="p-1.5 text-slate-400 hover:text-[rgb(var(--p-600))] hover:bg-[rgb(var(--p-50))] rounded-lg transition-colors"
          >
            <ArrowRight size={12} />
          </button>
          {showMove && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowMove(false)} />
              <div className="absolute right-0 top-full mt-1 min-w-[140px] rounded-xl border shadow-xl z-20 overflow-hidden py-1
                bg-white dark:bg-[rgb(var(--dark-surface2))] border-slate-200 dark:border-[rgb(var(--dark-border))]">
                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-[rgb(var(--dark-muted))]">
                  Mover a
                </p>
                {otherGroups.map(g => (
                  <button
                    key={g.id}
                    onClick={() => { onMove(item.id, groupId, g.id); setShowMove(false) }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 dark:text-[rgb(var(--dark-text2))]
                      hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <button
        onClick={() => onRemove(groupId, item.id)}
        className="p-1.5 text-slate-300 dark:text-[rgb(var(--dark-border))] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors flex-shrink-0"
      >
        <X size={12} />
      </button>
    </div>
  )
}

// ─── Sortable group ───────────────────────────────────────────────────────────

function SortableGroup({
  group, allGroups, onRemove, onRemoveItem, onMoveItem, onRename, onReorderItems,
}: {
  group: NavGroup
  allGroups: NavGroup[]
  onRemove: (id: string) => void
  onRemoveItem: (groupId: string, itemId: string) => void
  onMoveItem: (itemId: string, fromGroupId: string, toGroupId: string) => void
  onRename: (id: string, label: string) => void
  onReorderItems: (groupId: string, items: NavItem[]) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: group.id })
  const [editingLabel, setEditingLabel] = useState<string | null>(null)
  const otherGroups = allGroups.filter(g => g.id !== group.id)

  const itemSensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleItemDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = group.items.findIndex(i => i.id === active.id)
    const newIndex = group.items.findIndex(i => i.id === over.id)
    if (oldIndex !== -1 && newIndex !== -1) {
      onReorderItems(group.id, arrayMove(group.items, oldIndex, newIndex))
    }
  }

  const commitRename = (label: string) => {
    if (label.trim()) onRename(group.id, label.trim())
    setEditingLabel(null)
  }

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`card overflow-hidden transition-all ${isDragging ? 'opacity-60 shadow-2xl scale-[1.01]' : ''}`}
    >
      {/* Group header */}
      <div className="flex items-center gap-2 px-4 py-3.5 border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
        <button
          {...attributes} {...listeners}
          className="text-slate-300 dark:text-[rgb(var(--dark-border))] hover:text-slate-500 dark:hover:text-[rgb(var(--dark-text2))] cursor-grab active:cursor-grabbing p-0.5 flex-shrink-0 touch-none"
        >
          <GripVertical size={15} />
        </button>

        {editingLabel !== null ? (
          <div className="flex items-center gap-2 flex-1">
            <input
              className="flex-1 text-sm font-semibold"
              value={editingLabel}
              onChange={e => setEditingLabel(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') commitRename(editingLabel)
                if (e.key === 'Escape') setEditingLabel(null)
              }}
              autoFocus
            />
            <button onClick={() => commitRename(editingLabel ?? '')}
              className="p-1 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded">
              <Check size={13} />
            </button>
            <button onClick={() => setEditingLabel(null)}
              className="p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))] rounded">
              <X size={13} />
            </button>
          </div>
        ) : (
          <>
            <button
              onClick={() => setEditingLabel(group.label)}
              className="flex-1 text-left text-sm font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))] hover:underline"
            >
              {group.label}
            </button>
            <Badge variant="slate" className="text-[10px]">{group.items.length}</Badge>
          </>
        )}

        <button
          onClick={() => onRemove(group.id)}
          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors flex-shrink-0"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Items */}
      <div className="p-3 space-y-2">
        {group.items.length === 0 ? (
          <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))] text-center py-4
            border-2 border-dashed border-slate-200 dark:border-[rgb(var(--dark-border))] rounded-xl">
            Agrega páginas desde el panel derecho
          </p>
        ) : (
          <DndContext
            sensors={itemSensors}
            collisionDetection={closestCenter}
            onDragEnd={handleItemDragEnd}
          >
            <SortableContext items={group.items.map(i => i.id)} strategy={verticalListSortingStrategy}>
              {group.items.map(item => (
                <SortableNavItem
                  key={item.id}
                  item={item}
                  groupId={group.id}
                  otherGroups={otherGroups}
                  onRemove={onRemoveItem}
                  onMove={onMoveItem}
                />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function NavConfigPage() {
  const { groups, addGroup, removeGroup, renameGroup, addItem, removeItem, moveItem, setGroups, save } = useNavStore()
  const [newGroupLabel, setNewGroupLabel] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const usedPaths = new Set(groups.flatMap(g => g.items.map(i => i.path)))

  const groupSensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleGroupDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIdx = groups.findIndex(g => g.id === active.id)
    const newIdx = groups.findIndex(g => g.id === over.id)
    if (oldIdx !== -1 && newIdx !== -1) setGroups(arrayMove(groups, oldIdx, newIdx))
  }

  const handleReorderItems = (groupId: string, newItems: NavItem[]) => {
    setGroups(groups.map(g => g.id === groupId ? { ...g, items: newItems } : g))
  }

  const handleAddGroup = () => {
    const label = newGroupLabel.trim()
    if (!label) return
    addGroup(label)
    setNewGroupLabel('')
  }

  const handleSave = async () => {
    setSaving(true)
    await save()
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="page-title">Configurar Navegación</h1>
          <p className="page-subtitle">
            Arrastra grupos e ítems para reordenarlos. Los cambios se guardan en tu cuenta.
          </p>
        </div>
        <Button onClick={handleSave} loading={saving}>
          {saved ? <><Check size={14} /> Guardado</> : <><Save size={14} /> Guardar</>}
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* ── Groups + items (sortable) ─────────────────────────── */}
        <div className="xl:col-span-2 space-y-4">
          {groups.length === 0 && (
            <div className="card">
              <Empty
                icon={FolderPlus}
                title="Sin grupos"
                description="Crea un grupo y agrega páginas para que aparezcan en el sidebar."
              />
            </div>
          )}

          <DndContext sensors={groupSensors} collisionDetection={closestCenter} onDragEnd={handleGroupDragEnd}>
            <SortableContext items={groups.map(g => g.id)} strategy={verticalListSortingStrategy}>
              {groups.map(group => (
                <SortableGroup
                  key={group.id}
                  group={group}
                  allGroups={groups}
                  onRemove={removeGroup}
                  onRemoveItem={removeItem}
                  onMoveItem={moveItem}
                  onRename={renameGroup}
                  onReorderItems={handleReorderItems}
                />
              ))}
            </SortableContext>
          </DndContext>

          {/* Add group */}
          <div className="flex gap-2">
            <input
              value={newGroupLabel}
              onChange={e => setNewGroupLabel(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddGroup()}
              placeholder="Nombre del nuevo grupo…"
              className="flex-1"
            />
            <Button variant="secondary" onClick={handleAddGroup} disabled={!newGroupLabel.trim()}>
              <Plus size={14} /> Nuevo grupo
            </Button>
          </div>
        </div>

        {/* ── Available pages ───────────────────────────────────── */}
        <div className="xl:col-span-1">
          <div className="card overflow-hidden sticky top-4">
            <div className="px-4 py-3.5 border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))]">
                Páginas disponibles
              </h3>
              <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))] mt-0.5">
                Selecciona el grupo destino para agregar
              </p>
            </div>
            <div className="p-3 space-y-1.5">
              {PAGES_REGISTRY.map(page => {
                const Icon = page.icon
                const inUse = usedPaths.has(page.path)
                return (
                  <div
                    key={page.path}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all group
                      ${inUse
                        ? 'opacity-50 cursor-default'
                        : 'hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))]'
                      }`}
                  >
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: 'rgb(var(--p-50))' }}>
                      <Icon size={13} style={{ color: 'rgb(var(--p-600))' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 dark:text-[rgb(var(--dark-text))] truncate">{page.label}</p>
                      <p className="text-[10px] text-slate-400 dark:text-[rgb(var(--dark-muted))] font-mono">{page.path}</p>
                    </div>
                    {inUse ? (
                      <Check size={14} style={{ color: 'rgb(var(--p-500))' }} className="flex-shrink-0" />
                    ) : groups.length === 0 ? (
                      <span className="text-[10px] text-slate-300 dark:text-[rgb(var(--dark-muted))]">Sin grupo</span>
                    ) : (
                      <select
                        className="text-xs py-1 px-2 max-w-[110px] opacity-0 group-hover:opacity-100 transition-opacity"
                        defaultValue=""
                        onChange={e => {
                          if (e.target.value) {
                            addItem(e.target.value, page.path)
                            e.target.value = ''
                          }
                        }}
                        onClick={e => e.stopPropagation()}
                      >
                        <option value="">+ Agregar</option>
                        {groups.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
                      </select>
                    )}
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
