import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronDown, ChevronRight, Layers, Settings2,
  Palette, Moon, Sun, ChevronUp, Type,
} from 'lucide-react'
import { useUIStore } from '@/shared/store/ui.store'
import { useNavStore } from '@/shared/store/nav.store'
import { useThemeStore, type FontSize } from '@/shared/store/theme.store'
import { ColorPicker } from '@/shared/ui'
import { getPageMeta } from '@/app/pages.registry'

export function Sidebar() {
  const { sidebarCollapsed, toggleCollapsed } = useUIStore()
  const { groups } = useNavStore()
  const { darkMode, toggleDarkMode, primaryColor, setPrimaryColor, fontSize, setFontSize } = useThemeStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [uiOpen, setUiOpen] = useState(false)

  const activeGroupId = groups.find(g =>
    g.items.some(i => location.pathname.startsWith(i.path))
  )?.id

  const initOpen = () => {
    const map: Record<string, boolean> = {}
    groups.forEach(g => { map[g.id] = g.items.some(i => location.pathname.startsWith(i.path)) })
    return map
  }
  const [open, setOpen] = useState<Record<string, boolean>>(initOpen)
  const toggleGroup = (id: string) => setOpen(p => ({ ...p, [id]: !p[id] }))

  const FONT_LABELS: Record<FontSize, string> = { sm: 'S', md: 'M', lg: 'L' }

  return (
    <aside
      className="sidebar flex flex-col h-full flex-shrink-0 transition-all duration-300 ease-in-out"
      style={{ width: sidebarCollapsed ? '64px' : '260px' }}
    >
      {/* ── Logo / collapse toggle ───────────────────────────────── */}
      <button
        onClick={toggleCollapsed}
        title={sidebarCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
        className="flex items-center h-16 px-4 w-full border-b border-slate-100 dark:border-[rgb(var(--dark-border))]
                   hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors flex-shrink-0"
      >
        <div className={`flex items-center gap-3 min-w-0 ${sidebarCollapsed ? 'justify-center w-full' : ''}`}>
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
            style={{ background: `linear-gradient(135deg, rgb(var(--p-500)), rgb(var(--p-700)))` }}
          >
            <Layers size={15} className="text-white" />
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0 text-left">
              <p className="font-bold text-sm leading-none" style={{ color: 'rgb(var(--p-700))' }}>
                Hexa
              </p>
              <p className="text-[10px] text-slate-400 dark:text-[rgb(var(--dark-muted))] mt-0.5">
                Panel de control
              </p>
            </div>
          )}
        </div>
      </button>

      {/* ── Navigation ──────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2.5 min-h-0">
        {groups.length === 0 ? (
          !sidebarCollapsed && (
            <button
              onClick={() => navigate('/nav-config')}
              className="w-full text-left px-3 py-3 rounded-xl text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))]
                         hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors
                         border border-dashed border-slate-200 dark:border-[rgb(var(--dark-border))]"
            >
              <Settings2 size={12} className="inline mr-1.5 opacity-60" />
              Sin navegación configurada.{' '}
              <span className="underline" style={{ color: 'rgb(var(--p-600))' }}>Configurar →</span>
            </button>
          )
        ) : (
          <div className="space-y-0.5">
            {groups.map((group, gi) => {
              const isGroupActive = group.id === activeGroupId
              const isOpen = open[group.id] ?? isGroupActive

              return (
                <div key={group.id} className={gi > 0 && !sidebarCollapsed ? 'pt-2' : ''}>
                  {!sidebarCollapsed && (
                    <button
                      onClick={() => toggleGroup(group.id)}
                      className="w-full flex items-center gap-2 px-2 py-1.5 mb-1 rounded-lg transition-colors
                                 hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] group"
                    >
                      {isGroupActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: 'rgb(var(--p-500))' }}
                        />
                      )}
                      <span
                        className={`flex-1 text-left text-[10px] font-semibold uppercase tracking-widest transition-colors
                          ${isGroupActive
                            ? 'text-slate-700 dark:text-[rgb(var(--dark-text))]'
                            : 'text-slate-400 dark:text-[rgb(var(--dark-muted))] group-hover:text-slate-500 dark:group-hover:text-[rgb(var(--dark-text2))]'
                          }`}
                      >
                        {group.label}
                      </span>
                      {isOpen
                        ? <ChevronDown size={10} className="text-slate-300 dark:text-[rgb(var(--dark-muted))] flex-shrink-0" />
                        : <ChevronRight size={10} className="text-slate-300 dark:text-[rgb(var(--dark-muted))] flex-shrink-0" />
                      }
                    </button>
                  )}

                  {(isOpen || sidebarCollapsed) && (
                    <div className="space-y-0.5">
                      {group.items.map(item => {
                        const meta = getPageMeta(item.path)
                        const Icon = meta.icon
                        return (
                          <NavLink
                            key={item.id}
                            to={item.path}
                            end={item.path.split('/').length <= 2}
                            title={sidebarCollapsed ? meta.label : undefined}
                            className={({ isActive }) =>
                              `flex items-center gap-3 rounded-lg text-sm font-medium
                               transition-all duration-150 cursor-pointer select-none
                               ${sidebarCollapsed ? 'justify-center h-10 w-10 mx-auto' : 'px-3 py-2'}
                               ${isActive
                                 ? 'text-white shadow-sm'
                                 : 'text-slate-500 dark:text-[rgb(var(--dark-text2))] hover:text-slate-800 dark:hover:text-[rgb(var(--dark-text))] hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))]'
                               }`
                            }
                            style={({ isActive }) => isActive
                              ? { backgroundColor: 'rgb(var(--p-600))', boxShadow: '0 2px 8px rgb(var(--p-600) / 0.35)' }
                              : undefined
                            }
                          >
                            <Icon size={16} className="flex-shrink-0" />
                            {!sidebarCollapsed && <span className="truncate">{meta.label}</span>}
                          </NavLink>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </nav>

      {/* ── UI Config drawer (expanded sidebar only) ────────────── */}
      {!sidebarCollapsed && (
        <div className="border-t border-slate-100 dark:border-[rgb(var(--dark-border))] flex-shrink-0">
          {/* Config panel */}
          {uiOpen && (
            <div className="px-4 pt-4 pb-3 space-y-4 bg-slate-50 dark:bg-[rgb(var(--dark-bg))]
                            border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
              {/* Dark mode */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 dark:text-[rgb(var(--dark-text2))]">
                  Tema
                </span>
                <button
                  onClick={toggleDarkMode}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                    ${darkMode
                      ? 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300 dark:bg-[rgb(var(--dark-surface2))] dark:text-[rgb(var(--dark-text))]'
                    }`}
                >
                  {darkMode ? <Moon size={12} /> : <Sun size={12} />}
                  {darkMode ? 'Oscuro' : 'Claro'}
                </button>
              </div>

              {/* Color picker */}
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-[rgb(var(--dark-text2))] mb-2">
                  Color primario
                </p>
                <ColorPicker value={primaryColor} onChange={setPrimaryColor} />
              </div>

              {/* Font size */}
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-[rgb(var(--dark-text2))] mb-2 flex items-center gap-1.5">
                  <Type size={11} /> Tamaño de texto
                </p>
                <div className="flex gap-1.5">
                  {(['sm', 'md', 'lg'] as FontSize[]).map(s => (
                    <button
                      key={s}
                      onClick={() => setFontSize(s)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all
                        ${fontSize === s
                          ? 'text-white shadow-sm'
                          : 'bg-slate-200 dark:bg-[rgb(var(--dark-surface2))] text-slate-500 dark:text-[rgb(var(--dark-muted))] hover:bg-slate-300 dark:hover:bg-[rgb(var(--dark-hover))]'
                        }`}
                      style={fontSize === s ? { backgroundColor: 'rgb(var(--p-600))' } : undefined}
                    >
                      {FONT_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Drawer toggle button */}
          <button
            onClick={() => setUiOpen(v => !v)}
            className="w-full flex items-center gap-2.5 px-4 py-3 text-xs font-medium
                       text-slate-500 dark:text-[rgb(var(--dark-text2))]
                       hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))] transition-colors"
          >
            <Palette size={14} style={{ color: 'rgb(var(--p-500))' }} />
            <span className="flex-1 text-left">Apariencia</span>
            {uiOpen
              ? <ChevronDown size={12} className="opacity-50" />
              : <ChevronUp size={12} className="opacity-50" />
            }
          </button>
        </div>
      )}

      {/* ── Collapsed footer: palette icon ──────────────────────── */}
      {sidebarCollapsed && (
        <div className="border-t border-slate-100 dark:border-[rgb(var(--dark-border))] p-2 flex-shrink-0">
          <button
            onClick={() => { toggleCollapsed(); setUiOpen(true) }}
            title="Apariencia"
            className="w-10 h-10 flex items-center justify-center rounded-lg transition-colors
                       text-slate-400 dark:text-[rgb(var(--dark-muted))]
                       hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))]"
          >
            <Palette size={16} />
          </button>
        </div>
      )}
    </aside>
  )
}
