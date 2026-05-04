import { useState } from 'react'
import { Save, Shield, Clock, Database, Mail } from 'lucide-react'

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={onClick} className="toggle" data-on={String(on)}>
      <span className="toggle-thumb" />
    </button>
  )
}

export function AdminSettingsPage() {
  const [appName, setAppName] = useState('MyApp')
  const [supportEmail, setSupportEmail] = useState('')
  const [twoFactor, setTwoFactor] = useState(false)
  const [autoExpire, setAutoExpire] = useState(true)
  const [maintenance, setMaintenance] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Configuración del sistema</h1>
        <p className="page-subtitle">Ajustes generales de la plataforma</p>
      </div>

      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {/* ── General ─────────────────────────────────────────────────── */}
          <div className="settings-section xl:col-span-2">
            <h2 className="settings-title flex items-center gap-2">
              <Database size={15} style={{ color: 'rgb(var(--p-600))' }} />
              General
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Nombre de la aplicación
                </label>
                <input
                  type="text"
                  value={appName}
                  onChange={e => setAppName(e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email de soporte
                </label>
                <input
                  type="email"
                  value={supportEmail}
                  onChange={e => setSupportEmail(e.target.value)}
                  placeholder="soporte@empresa.com"
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  URL de la aplicación
                </label>
                <input type="url" placeholder="https://miapp.com" className="w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Zona horaria del servidor
                </label>
                <select className="w-full">
                  <option>UTC</option>
                  <option>América/Bogotá</option>
                  <option>América/Mexico_City</option>
                  <option>Europa/Madrid</option>
                </select>
              </div>
            </div>
          </div>

          {/* ── Seguridad ────────────────────────────────────────────────── */}
          <div className="settings-section">
            <h2 className="settings-title flex items-center gap-2">
              <Shield size={15} style={{ color: 'rgb(var(--p-600))' }} />
              Seguridad
            </h2>
            <div className="space-y-4">
              {[
                { label: 'Requerir 2FA para administradores', desc: 'Los admins deben usar autenticación de dos factores', on: twoFactor, set: setTwoFactor },
                { label: 'Expiración de sesión automática', desc: 'Cerrar sesión tras 30 min de inactividad', on: autoExpire, set: setAutoExpire },
                { label: 'Modo mantenimiento', desc: 'Solo los administradores pueden acceder', on: maintenance, set: setMaintenance },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{item.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                  <Toggle on={item.on} onClick={() => item.set(!item.on)} />
                </div>
              ))}
            </div>
          </div>

          {/* ── Sesiones ─────────────────────────────────────────────────── */}
          <div className="settings-section">
            <h2 className="settings-title flex items-center gap-2">
              <Clock size={15} style={{ color: 'rgb(var(--p-600))' }} />
              Sesiones y tokens
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Duración del access token
                </label>
                <select className="w-full">
                  <option value="15m">15 minutos (recomendado)</option>
                  <option value="30m">30 minutos</option>
                  <option value="1h">1 hora</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Duración del refresh token
                </label>
                <select className="w-full">
                  <option value="7d">7 días (recomendado)</option>
                  <option value="14d">14 días</option>
                  <option value="30d">30 días</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Máximo de sesiones por usuario
                </label>
                <select className="w-full">
                  <option value="1">1 sesión activa</option>
                  <option value="3">3 sesiones activas</option>
                  <option value="10">Sin límite</option>
                </select>
              </div>
            </div>
          </div>

          {/* ── Email ────────────────────────────────────────────────────── */}
          <div className="settings-section xl:col-span-2">
            <h2 className="settings-title flex items-center gap-2">
              <Mail size={15} style={{ color: 'rgb(var(--p-600))' }} />
              Servidor de correo (SMTP)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Host SMTP</label>
                <input type="text" placeholder="smtp.gmail.com" className="w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Puerto</label>
                <input type="number" placeholder="587" className="w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Cifrado</label>
                <select className="w-full">
                  <option>TLS</option>
                  <option>SSL</option>
                  <option>Ninguno</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Usuario SMTP</label>
                <input type="text" placeholder="usuario@empresa.com" className="w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Contraseña SMTP</label>
                <input type="password" placeholder="••••••••" className="w-full" />
              </div>
            </div>
          </div>

        </div>

        <div className="mt-5 flex gap-3">
          <button type="submit" className="btn-primary">
            <Save size={15} />
            {saved ? '¡Guardado!' : 'Guardar cambios'}
          </button>
          <button type="button" className="btn-ghost">Cancelar</button>
        </div>
      </form>
    </div>
  )
}
