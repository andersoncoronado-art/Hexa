import { useState } from 'react'
import { useThemeStore, type FontSize } from '@/shared/store/theme.store'
import { Sun, Moon, Type, Palette, Bell, Globe, Monitor } from 'lucide-react'
import { ColorPicker, CustomSelect, Toggle, Alert, Badge } from '@/shared/ui'
import type { CustomSelectOption } from '@/shared/ui'

const LANGUAGE_OPTIONS: CustomSelectOption[] = [
  { value: 'es', label: 'Español', description: 'Español latinoamericano' },
  { value: 'en', label: 'English', description: 'US English' },
  { value: 'pt', label: 'Português', description: 'Português do Brasil' },
]

const TIMEZONE_OPTIONS: CustomSelectOption[] = [
  { value: 'America/Bogota',      label: 'Bogotá',       description: 'UTC-5' },
  { value: 'America/Mexico_City', label: 'Ciudad de México', description: 'UTC-6' },
  { value: 'America/Santiago',    label: 'Santiago',     description: 'UTC-4' },
  { value: 'Europe/Madrid',       label: 'Madrid',       description: 'UTC+1' },
]

function SectionHeader({ icon: Icon, title, description }: {
  icon: React.ElementType; title: string; description?: string
}) {
  return (
    <div className="flex items-center gap-3 mb-5 pb-4"
      style={{ borderBottom: '1px solid rgb(var(--p-50))' }}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: 'rgb(var(--p-50))' }}>
        <Icon size={16} style={{ color: 'rgb(var(--p-600))' }} />
      </div>
      <div>
        <h2 className="text-sm font-bold text-slate-800 dark:text-[rgb(var(--dark-text))]">{title}</h2>
        {description && (
          <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))] mt-0.5">{description}</p>
        )}
      </div>
    </div>
  )
}

export function UserSettingsPage() {
  const { primaryColor, darkMode, fontSize, setPrimaryColor, toggleDarkMode, setFontSize } = useThemeStore()
  const [notif, setNotif] = useState({ email: true, app: true, updates: false })
  const [saved, setSaved] = useState(false)

  const fontSizes: { value: FontSize; label: string; desc: string; preview: string }[] = [
    { value: 'sm', label: 'Compacto',  desc: '13px', preview: 'Aa' },
    { value: 'md', label: 'Normal',    desc: '14px', preview: 'Aa' },
    { value: 'lg', label: 'Grande',    desc: '16px', preview: 'Aa' },
  ]

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="min-h-full">
      {/* ── Header ─────────────────────────────────────── */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-[rgb(var(--dark-text))]">
            Configuración
          </h1>
          <p className="text-sm text-slate-500 dark:text-[rgb(var(--dark-text2))] mt-1">
            Personaliza tu experiencia en la plataforma
          </p>
        </div>
        <button className="btn-primary" onClick={handleSave}>
          {saved ? '¡Guardado!' : 'Guardar todo'}
        </button>
      </div>

      {saved && (
        <Alert variant="success" className="mb-5" dismissible onDismiss={() => setSaved(false)}>
          Preferencias guardadas correctamente. Se aplican en tiempo real.
        </Alert>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        {/* ── Color principal ─────────────────────────── */}
        <div className="card p-6 xl:col-span-2">
          <SectionHeader icon={Palette} title="Color de la aplicación"
            description="El color seleccionado se aplica a toda la interfaz en tiempo real" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ColorPicker value={primaryColor} onChange={setPrimaryColor} />

            {/* Live preview */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-[rgb(var(--dark-text2))] uppercase tracking-wider">
                Vista previa
              </p>
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-[rgb(var(--dark-border))] shadow-sm">
                {/* Fake sidebar strip */}
                <div className="flex">
                  <div className="w-10 py-4 px-2 space-y-3 flex flex-col items-center"
                    style={{ backgroundColor: 'white', borderRight: '1px solid #e8f0eb' }}>
                    <div className="w-5 h-5 rounded-md" style={{ backgroundColor: 'rgb(var(--p-600))' }} />
                    <div className="w-5 h-1.5 rounded" style={{ backgroundColor: 'rgb(var(--p-600))' }} />
                    <div className="w-5 h-1.5 rounded bg-slate-200" />
                    <div className="w-5 h-1.5 rounded bg-slate-200" />
                  </div>
                  {/* Fake content */}
                  <div className="flex-1 p-3 bg-slate-50">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgb(var(--p-100))' }} />
                      <div className="h-2 w-20 rounded bg-slate-200" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[0,1,2].map(i => (
                        <div key={i} className="bg-white rounded-lg p-2 border border-slate-100">
                          <div className="w-4 h-4 rounded mb-1" style={{ backgroundColor: i === 0 ? 'rgb(var(--p-50))' : '#f1f5f9' }} />
                          <div className="h-1.5 w-full rounded" style={{ backgroundColor: i === 0 ? 'rgb(var(--p-200))' : '#e2e8f0' }} />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <div className="px-2 py-1 rounded-lg text-white text-[8px] font-medium"
                        style={{ backgroundColor: 'rgb(var(--p-600))' }}>
                        Botón
                      </div>
                      <div className="px-2 py-1 rounded-lg text-[8px] font-medium border border-slate-200 text-slate-500">
                        Secundario
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-muted))]">
                Color actual: <code className="font-mono" style={{ color: 'rgb(var(--p-600))' }}>{primaryColor}</code>
              </p>
            </div>
          </div>
        </div>

        {/* ── Tema / Modo oscuro ──────────────────────── */}
        <div className="card p-6">
          <SectionHeader icon={Monitor} title="Apariencia" description="Modo de visualización de la interfaz" />

          <div className="space-y-4">
            {/* Mode cards */}
            {[
              { key: false, icon: Sun,  label: 'Claro',  desc: 'Fondo blanco y colores suaves' },
              { key: true,  icon: Moon, label: 'Oscuro', desc: 'Superficies oscuras tintadas con el color base' },
            ].map(mode => (
              <button
                key={String(mode.key)}
                onClick={() => mode.key !== darkMode && toggleDarkMode()}
                className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${
                  darkMode === mode.key
                    ? ''
                    : 'border-slate-200 dark:border-[rgb(var(--dark-border))] hover:border-slate-300'
                }`}
                style={darkMode === mode.key
                  ? { borderColor: 'rgb(var(--p-500))', backgroundColor: 'rgb(var(--p-50))' }
                  : {}
                }
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: darkMode === mode.key ? 'rgb(var(--p-100))' : '#f8fafc' }}>
                  <mode.icon size={16} style={{ color: darkMode === mode.key ? 'rgb(var(--p-600))' : '#94a3b8' }} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800 dark:text-[rgb(var(--dark-text))]">
                    Modo {mode.label}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))]">{mode.desc}</p>
                </div>
                {darkMode === mode.key && (
                  <Badge variant="primary">Activo</Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ── Tamaño de letra ─────────────────────────── */}
        <div className="card p-6">
          <SectionHeader icon={Type} title="Tamaño de texto"
            description="Afecta todos los textos de la aplicación" />

          <div className="grid grid-cols-3 gap-3">
            {fontSizes.map(f => (
              <button
                key={f.value}
                onClick={() => setFontSize(f.value)}
                className={`rounded-2xl border-2 py-4 text-center transition-all hover:scale-105 active:scale-100`}
                style={fontSize === f.value
                  ? { borderColor: 'rgb(var(--p-500))', backgroundColor: 'rgb(var(--p-50))' }
                  : { borderColor: '#e2e8f0' }
                }
              >
                <p className="font-black leading-none mb-1"
                  style={{
                    fontSize: f.value === 'sm' ? '20px' : f.value === 'md' ? '24px' : '28px',
                    color: fontSize === f.value ? 'rgb(var(--p-600))' : '#94a3b8',
                  }}>
                  {f.preview}
                </p>
                <p className="text-xs font-semibold text-slate-700 dark:text-[rgb(var(--dark-text2))]">{f.label}</p>
                <p className="text-[10px] text-slate-400">{f.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ── Notificaciones ──────────────────────────── */}
        <div className="card p-6">
          <SectionHeader icon={Bell} title="Notificaciones"
            description="Controla qué alertas recibes" />

          <div className="space-y-4">
            {[
              { key: 'email' as const,   label: 'Notificaciones por email',  desc: 'Recibir alertas en tu correo electrónico' },
              { key: 'app' as const,     label: 'Notificaciones en la app',  desc: 'Mostrar alertas dentro del panel' },
              { key: 'updates' as const, label: 'Actualizaciones del sistema', desc: 'Avisos sobre nuevas funciones y cambios' },
            ].map(item => (
              <Toggle
                key={item.key}
                checked={notif[item.key]}
                onChange={v => setNotif(n => ({ ...n, [item.key]: v }))}
                label={item.label}
                description={item.desc}
              />
            ))}
          </div>
        </div>

        {/* ── Idioma y región ─────────────────────────── */}
        <div className="card p-6">
          <SectionHeader icon={Globe} title="Idioma y región"
            description="Configura tu idioma y zona horaria preferidos" />

          <div className="space-y-4">
            <CustomSelect
              label="Idioma de la interfaz"
              options={LANGUAGE_OPTIONS}
              value="es"
              onChange={() => {}}
              searchable
            />
            <CustomSelect
              label="Zona horaria"
              options={TIMEZONE_OPTIONS}
              value="America/Bogota"
              onChange={() => {}}
              searchable
            />
          </div>
        </div>

      </div>
    </div>
  )
}
