import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Role = 'admin' | 'user'

export interface AuthUser {
  id: number | string
  name: string
  email: string
  role: Role
  avatar?: string | null
  googleId?: string | null
  status?: string
}

interface AuthStore {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (user: AuthUser, tokens: { accessToken: string; refreshToken: string }) => void
  logout: () => void
  setLoading: (v: boolean) => void
  setUser: (user: AuthUser) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      login: (user, tokens) => {
        localStorage.setItem('accessToken', tokens.accessToken)
        localStorage.setItem('refreshToken', tokens.refreshToken)
        set({ user, accessToken: tokens.accessToken, refreshToken: tokens.refreshToken, isAuthenticated: true })
      },
      logout: () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('app-theme')
        // Reset visual theme to defaults
        import('@/shared/utils/color.utils').then(({ applyTheme }) => {
          applyTheme('#006941', false, 'md')
        })
        // Reset nav store
        import('@/shared/store/nav.store').then(({ useNavStore }) => {
          useNavStore.getState().setGroups([])
        })
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false })
      },
      setLoading: (isLoading) => set({ isLoading }),
      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth',
      partialize: (s) => ({ user: s.user, accessToken: s.accessToken, refreshToken: s.refreshToken, isAuthenticated: s.isAuthenticated }),
    }
  )
)
