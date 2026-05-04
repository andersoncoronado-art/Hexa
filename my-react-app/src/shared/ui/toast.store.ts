import { create } from 'zustand'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ToastItem {
  id: string
  message: string
  title?: string
  variant: ToastVariant
  duration?: number
}

interface ToastStore {
  toasts: ToastItem[]
  push: (toast: Omit<ToastItem, 'id'>) => void
  dismiss: (id: string) => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  push: (toast) => {
    const id = Math.random().toString(36).slice(2)
    set(s => ({ toasts: [...s.toasts, { ...toast, id }] }))
    const dur = toast.duration ?? 4000
    if (dur > 0) setTimeout(() => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })), dur)
  },
  dismiss: (id) => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })),
}))

// Imperative helper — call from anywhere, no hook needed
export const toast = {
  info:    (message: string, title?: string) => useToastStore.getState().push({ message, title, variant: 'info' }),
  success: (message: string, title?: string) => useToastStore.getState().push({ message, title, variant: 'success' }),
  warning: (message: string, title?: string) => useToastStore.getState().push({ message, title, variant: 'warning' }),
  error:   (message: string, title?: string) => useToastStore.getState().push({ message, title, variant: 'error' }),
}
