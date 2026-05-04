import { useState } from 'react'
import { Save, Camera, Key, Shield, Mail, User, CheckCircle2 } from 'lucide-react'
import { useAuthStore } from '@/shared/store/auth.store'
import { Avatar, Button, Input, Alert, Badge, Divider } from '@/shared/ui'

export function UserProfilePage() {
  const { user } = useAuthStore()
  const [name, setName]   = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="min-h-full">
      {/* ── Header ─────────────────────────────────────── */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-[rgb(var(--dark-text))]">Mi Perfil</h1>
        <p className="text-sm text-slate-500 dark:text-[rgb(var(--dark-text2))] mt-1">
          Gestiona tu información personal y seguridad de la cuenta
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">

        {/* ── Left: Avatar card ───────────────────────── */}
        <div className="xl:col-span-1">
          <div className="card p-6 flex flex-col items-center text-center sticky top-4">
            {/* Avatar */}
            <div className="relative mb-4">
              <Avatar src={user?.avatar} name={user?.name} size="xl"
                className="ring-4 ring-white dark:ring-[rgb(var(--dark-surface))] shadow-lg" />
              <button
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md border-2 border-white dark:border-[rgb(var(--dark-surface))] transition-all hover:scale-110"
                style={{ backgroundColor: 'rgb(var(--p-600))' }}
                title="Cambiar foto"
              >
                <Camera size={13} />
              </button>
            </div>

            <h3 className="font-bold text-slate-800 dark:text-[rgb(var(--dark-text))] text-base mt-1">
              {user?.name}
            </h3>
            <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))] mt-0.5">
              {user?.email}
            </p>

            <Badge
              variant="primary"
              className="mt-3"
            >
              {user?.role === 'admin' ? 'Administrador' : 'Usuario'}
            </Badge>

            <Divider className="w-full mt-4" />

            <div className="w-full space-y-2.5 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'rgb(var(--p-50))' }}>
                  <Shield size={12} style={{ color: 'rgb(var(--p-600))' }} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 dark:text-[rgb(var(--dark-muted))]">ID</p>
                  <p className="text-xs font-mono font-medium text-slate-600 dark:text-[rgb(var(--dark-text2))]">
                    #{user?.id}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'rgb(var(--p-50))' }}>
                  <Mail size={12} style={{ color: 'rgb(var(--p-600))' }} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-slate-400 dark:text-[rgb(var(--dark-muted))]">Email</p>
                  <p className="text-xs font-medium text-slate-600 dark:text-[rgb(var(--dark-text2))] truncate">
                    {user?.email}
                  </p>
                </div>
              </div>

              {user?.googleId && (
                <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl mt-2"
                  style={{ backgroundColor: 'rgb(var(--p-50))' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span className="text-xs font-medium" style={{ color: 'rgb(var(--p-700))' }}>
                    Google conectado
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Right: Forms ────────────────────────────── */}
        <div className="xl:col-span-3 space-y-5">

          {/* Info personal */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5 pb-4"
              style={{ borderBottom: '1px solid rgb(var(--p-50))' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'rgb(var(--p-50))' }}>
                <User size={15} style={{ color: 'rgb(var(--p-600))' }} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800 dark:text-[rgb(var(--dark-text))]">
                  Información personal
                </h2>
                <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))]">
                  Tu nombre y email público en el sistema
                </p>
              </div>
            </div>

            {saved && (
              <Alert variant="success" className="mb-4">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} />
                  Cambios guardados correctamente
                </span>
              </Alert>
            )}

            <form onSubmit={handleSave}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <Input
                  label="Nombre completo"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  leading={<User size={14} />}
                />
                <Input
                  label="Correo electrónico"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  leading={<Mail size={14} />}
                />
              </div>
              <Button type="submit">
                <Save size={14} />
                {saved ? '¡Guardado!' : 'Guardar cambios'}
              </Button>
            </form>
          </div>

          {/* Seguridad */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-5 pb-4"
              style={{ borderBottom: '1px solid rgb(var(--p-50))' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'rgb(var(--p-50))' }}>
                <Key size={15} style={{ color: 'rgb(var(--p-600))' }} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800 dark:text-[rgb(var(--dark-text))]">
                  Seguridad
                </h2>
                <p className="text-xs text-slate-400 dark:text-[rgb(var(--dark-text2))]">
                  Actualiza tu contraseña periódicamente
                </p>
              </div>
            </div>

            {user?.googleId ? (
              <Alert variant="info">
                Tu cuenta usa <strong>Google Sign-In</strong>. Administra tu contraseña desde tu cuenta de Google.
              </Alert>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Contraseña actual" type="password" placeholder="••••••••" />
                <div /> {/* spacer */}
                <Input label="Nueva contraseña" type="password" placeholder="Mínimo 8 caracteres" hint="Usa letras, números y símbolos" />
                <Input label="Confirmar contraseña" type="password" placeholder="Repite la nueva contraseña" />
                <div className="sm:col-span-2">
                  <Button variant="secondary">
                    <Key size={14} />
                    Actualizar contraseña
                  </Button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
