import { create } from 'zustand'

interface UIStore {
  sidebarCollapsed: boolean
  sidebarMobileOpen: boolean
  toggleCollapsed: () => void
  toggleMobile: () => void
  closeMobile: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarCollapsed: false,
  sidebarMobileOpen: false,
  toggleCollapsed: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  toggleMobile: () => set((s) => ({ sidebarMobileOpen: !s.sidebarMobileOpen })),
  closeMobile: () => set({ sidebarMobileOpen: false }),
}))
