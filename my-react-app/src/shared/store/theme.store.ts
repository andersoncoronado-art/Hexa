import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { applyTheme } from '@/shared/utils/color.utils'

export type FontSize = 'sm' | 'md' | 'lg'

interface ThemeStore {
  primaryColor: string
  darkMode: boolean
  fontSize: FontSize
  setPrimaryColor: (color: string) => void
  toggleDarkMode: () => void
  setDarkMode: (v: boolean) => void
  setFontSize: (size: FontSize) => void
  /** Apply preferences loaded from API without triggering a sync back */
  loadFromApi: (color: string, darkMode: boolean, fontSize: FontSize) => void
}

function syncToApi(color: string, darkMode: boolean, fontSize: FontSize) {
  // Only sync when the user is authenticated (token present)
  const token = localStorage.getItem('accessToken')
  if (!token) return
  import('@/shared/api/preferences.api').then(({ preferencesApi }) => {
    preferencesApi.update({ themeColor: color, darkMode, fontSize }).catch(() => {/* ignore */})
  })
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      primaryColor: '#006941',
      darkMode: false,
      fontSize: 'md',

      setPrimaryColor: (primaryColor) => {
        set({ primaryColor })
        applyTheme(primaryColor, get().darkMode, get().fontSize)
        syncToApi(primaryColor, get().darkMode, get().fontSize)
      },
      toggleDarkMode: () => {
        const darkMode = !get().darkMode
        set({ darkMode })
        applyTheme(get().primaryColor, darkMode, get().fontSize)
        syncToApi(get().primaryColor, darkMode, get().fontSize)
      },
      setDarkMode: (darkMode) => {
        set({ darkMode })
        applyTheme(get().primaryColor, darkMode, get().fontSize)
        syncToApi(get().primaryColor, darkMode, get().fontSize)
      },
      setFontSize: (fontSize) => {
        set({ fontSize })
        applyTheme(get().primaryColor, get().darkMode, fontSize)
        syncToApi(get().primaryColor, get().darkMode, fontSize)
      },
      loadFromApi: (primaryColor, darkMode, fontSize) => {
        set({ primaryColor, darkMode, fontSize })
        applyTheme(primaryColor, darkMode, fontSize)
        // No sync — we just loaded from the API
      },
    }),
    { name: 'app-theme' }
  )
)

// Apply theme immediately on module load (before first render — no flash)
if (typeof window !== 'undefined') {
  try {
    const raw = localStorage.getItem('app-theme')
    const saved = raw ? JSON.parse(raw) : null
    const state = saved?.state ?? {}
    applyTheme(
      state.primaryColor ?? '#006941',
      state.darkMode ?? false,
      state.fontSize ?? 'md'
    )
  } catch {
    applyTheme('#006941', false, 'md')
  }
}
