import { useEffect, useRef } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/shared/store/auth.store'
import { useNavStore } from '@/shared/store/nav.store'
import { useThemeStore } from '@/shared/store/theme.store'
import { preferencesApi } from '@/shared/api/preferences.api'
import type { NavGroup } from '@/shared/store/nav.store'

export function PrivateRoute() {
  const { isAuthenticated } = useAuthStore()
  const { setGroups } = useNavStore()
  const { loadFromApi } = useThemeStore()
  const loaded = useRef(false)

  useEffect(() => {
    if (!isAuthenticated || loaded.current) return
    loaded.current = true

    preferencesApi.get().then(prefs => {
      // Apply all theme prefs from DB (no API round-trip triggered)
      loadFromApi(
        prefs.themeColor,
        prefs.darkMode,
        prefs.fontSize as 'sm' | 'md' | 'lg'
      )
      // Load navigation groups
      if (Array.isArray(prefs.navConfig) && prefs.navConfig.length > 0) {
        setGroups(prefs.navConfig as NavGroup[])
      }
    }).catch(() => {/* silently ignore — use local defaults */})
  }, [isAuthenticated, setGroups, loadFromApi])

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}
