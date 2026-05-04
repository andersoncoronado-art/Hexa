import { useState } from 'react'
import { Menu, Bell, LogOut, ChevronDown, Settings, User, ChevronRight } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useUIStore } from '@/shared/store/ui.store'
import { useAuthStore } from '@/shared/store/auth.store'
import { useNavStore } from '@/shared/store/nav.store'
import { authApi } from '@/modules/auth/auth.api'
import { Avatar } from '@/shared/ui'
import { getPageMeta } from '@/app/pages.registry'

const ROLE_LABELS: Record<string, string> = { admin: 'Administrador', user: 'Usuario' }

export function Navbar() {
  const { toggleMobile } = useUIStore()
  const { user, logout, refreshToken } = useAuthStore()
  const { groups } = useNavStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const handleLogout = async () => {
    setDropdownOpen(false)
    try { if (refreshToken) await authApi.logout(refreshToken) } catch { /* noop */ }
    logout()
    navigate('/login')
  }

  // Breadcrumb: find group label + page label
  const currentGroup = groups.find(g =>
    g.items.some(i => location.pathname.startsWith(i.path))
  )
  const pageMeta = getPageMeta(location.pathname)
  const PageIcon = pageMeta.icon

  return (
    <header className="topbar h-14 flex items-center px-4 gap-3 flex-shrink-0">
      {/* Mobile menu */}
      <button
        onClick={toggleMobile}
        className="md:hidden p-2 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))]
                   dark:text-[rgb(var(--dark-muted))] transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0">
        {currentGroup && (
          <>
            <span className="text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))] hidden sm:block">
              {currentGroup.label}
            </span>
            <ChevronRight size={12} className="text-slate-300 dark:text-[rgb(var(--dark-muted))] hidden sm:block flex-shrink-0" />
          </>
        )}
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: 'rgb(var(--p-50))' }}
          >
            <PageIcon size={13} style={{ color: 'rgb(var(--p-600))' }} />
          </div>
          <span className="text-sm font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))] truncate">
            {pageMeta.label}
          </span>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* Bell */}
        <button
          className="relative p-2.5 rounded-lg text-slate-400 dark:text-[rgb(var(--dark-muted))]
                     hover:text-slate-600 dark:hover:text-[rgb(var(--dark-text))]
                     hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
        >
          <Bell size={16} />
          <span
            className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full ring-[1.5px] ring-white dark:ring-[rgb(var(--dark-surface))]"
            style={{ backgroundColor: 'rgb(var(--p-500))' }}
          />
        </button>

        {/* User dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(v => !v)}
            className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg
                       hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors ml-0.5"
          >
            <Avatar src={user?.avatar} name={user?.name} size="sm" />
            <div className="hidden sm:block text-left min-w-0">
              <p className="text-xs font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))] leading-tight truncate max-w-[90px]">
                {user?.name}
              </p>
              <p className="text-[10px] text-slate-400 dark:text-[rgb(var(--dark-text2))] leading-tight">
                {ROLE_LABELS[user?.role ?? ''] ?? user?.role}
              </p>
            </div>
            <ChevronDown
              size={12}
              className="text-slate-400 dark:text-[rgb(var(--dark-muted))] hidden sm:block flex-shrink-0 transition-transform duration-150"
              style={{ transform: dropdownOpen ? 'rotate(180deg)' : '' }}
            />
          </button>

          {dropdownOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
              <div
                className="absolute right-0 top-full mt-2 w-60 rounded-2xl border shadow-2xl z-20 overflow-hidden
                           bg-white dark:bg-[rgb(var(--dark-surface2))] border-slate-100 dark:border-[rgb(var(--dark-border))]"
              >
                {/* Header */}
                <div className="px-4 py-3.5 flex items-center gap-3 border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
                  <Avatar src={user?.avatar} name={user?.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))] truncate">
                      {user?.name}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))] truncate">
                      {user?.email}
                    </p>
                    <span
                      className="inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'rgb(var(--p-50))', color: 'rgb(var(--p-700))' }}
                    >
                      {ROLE_LABELS[user?.role ?? ''] ?? user?.role}
                    </span>
                  </div>
                </div>

                {/* Menu items */}
                <div className="py-1.5">
                  {[
                    { icon: User,     label: 'Mi perfil',     path: '/user/profile' },
                    { icon: Settings, label: 'Configuración', path: '/user/settings' },
                  ].map(item => (
                    <button
                      key={item.path}
                      onClick={() => { setDropdownOpen(false); navigate(item.path) }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm
                                 text-slate-600 dark:text-[rgb(var(--dark-text2))]
                                 hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
                    >
                      <item.icon size={14} className="flex-shrink-0 opacity-60" />
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="border-t border-slate-100 dark:border-[rgb(var(--dark-border))] py-1.5">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm
                               text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <LogOut size={14} className="flex-shrink-0" />
                    Cerrar sesión
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
