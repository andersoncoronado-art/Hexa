import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface NavItem  { id: string; path: string }
export interface NavGroup { id: string; label: string; items: NavItem[] }

interface NavStore {
  groups: NavGroup[]
  setGroups: (groups: NavGroup[]) => void
  addGroup: (label: string) => void
  removeGroup: (id: string) => void
  renameGroup: (id: string, label: string) => void
  addItem: (groupId: string, path: string) => void
  removeItem: (groupId: string, itemId: string) => void
  moveItem: (itemId: string, from: string, to: string) => void
  reorderGroups: (groups: NavGroup[]) => void
  reorderItems: (groupId: string, items: NavItem[]) => void
  resetToDefaults: () => void
  save: () => Promise<void>
}

function uid() { return Math.random().toString(36).slice(2, 9) }

const DEFAULT_GROUPS: NavGroup[] = [
  {
    id: 'modulos',
    label: 'Módulos',
    items: [
      { id: 'example',  path: '/example' },
      { id: 'realtime', path: '/realtime' },
    ],
  },
]

export const useNavStore = create<NavStore>()(
  persist(
    (set, get) => ({
      groups: DEFAULT_GROUPS,

      setGroups: (groups) => set({ groups }),

      addGroup: (label) =>
        set(s => ({ groups: [...s.groups, { id: uid(), label, items: [] }] })),

      removeGroup: (id) =>
        set(s => ({ groups: s.groups.filter(g => g.id !== id) })),

      renameGroup: (id, label) =>
        set(s => ({ groups: s.groups.map(g => g.id === id ? { ...g, label } : g) })),

      addItem: (groupId, path) =>
        set(s => ({
          groups: s.groups.map(g =>
            g.id === groupId ? { ...g, items: [...g.items, { id: uid(), path }] } : g
          ),
        })),

      removeItem: (groupId, itemId) =>
        set(s => ({
          groups: s.groups.map(g =>
            g.id === groupId ? { ...g, items: g.items.filter(i => i.id !== itemId) } : g
          ),
        })),

      moveItem: (itemId, from, to) => {
        const item = get().groups.find(g => g.id === from)?.items.find(i => i.id === itemId)
        if (!item) return
        set(s => ({
          groups: s.groups.map(g => {
            if (g.id === from) return { ...g, items: g.items.filter(i => i.id !== itemId) }
            if (g.id === to)   return { ...g, items: [...g.items, item] }
            return g
          }),
        }))
      },

      reorderGroups: (groups) => set({ groups }),

      reorderItems: (groupId, items) =>
        set(s => ({ groups: s.groups.map(g => g.id === groupId ? { ...g, items } : g) })),

      resetToDefaults: () => set({ groups: DEFAULT_GROUPS }),

      save: async () => {
        try {
          const { preferencesApi } = await import('@/shared/api/preferences.api')
          await preferencesApi.update({ navConfig: get().groups })
        } catch { /* offline or unauthenticated — ignore */ }
      },
    }),
    { name: 'hexa-nav' }
  )
)
