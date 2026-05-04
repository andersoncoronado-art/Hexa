import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'
import { Layers, Eye, EyeOff, Loader2 } from 'lucide-react'
import { authApi } from '../../auth.api'
import { useAuthStore } from '@/shared/store/auth.store'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(null); setLoading(true)
    try {
      const { user, tokens } = await authApi.login(email, password)
      login(user, tokens); navigate('/')
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? 'Error al iniciar sesión')
    } finally { setLoading(false) }
  }

  const handleGoogle = async (cr: { credential?: string }) => {
    if (!cr.credential) return
    setError(null); setLoading(true)
    try {
      const { user, tokens } = await authApi.google(cr.credential)
      login(user, tokens); navigate('/')
    } catch { setError('Error al autenticar con Google') }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
            style={{ backgroundColor: 'rgb(var(--p-600))' }}
          >
            <Layers size={26} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Bienvenido</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Inicia sesión en tu cuenta</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-8">
          {error && (
            <div className="mb-4 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Correo electrónico
              </label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@email.com" className="w-full" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pr-10"
                />
                <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-2.5">
              {loading && <Loader2 size={16} className="animate-spin" />}
              Iniciar sesión
            </button>
          </form>

          {GOOGLE_CLIENT_ID && (
            <>
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200 dark:border-slate-700" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white dark:bg-slate-800 px-3 text-xs text-slate-400">o continúa con</span>
                </div>
              </div>
              <div className="flex justify-center">
                <GoogleLogin onSuccess={handleGoogle} onError={() => setError('Error con Google Sign-In')} />
              </div>
            </>
          )}

          {!GOOGLE_CLIENT_ID && (
            <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-600">
              Configura <code className="bg-slate-100 dark:bg-slate-700 px-1 rounded">VITE_GOOGLE_CLIENT_ID</code> para habilitar Google Sign-In
            </p>
          )}

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="font-medium hover:underline" style={{ color: 'rgb(var(--p-600))' }}>
              Crear cuenta
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
