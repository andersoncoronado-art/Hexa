import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react'
import { useToastStore, type ToastVariant } from './toast.store'

const cfg: Record<ToastVariant, { icon: typeof Info; bg: string; border: string; accent: string }> = {
  info:    { icon: Info,          bg: 'rgb(var(--accent-info-bg))',  border: 'rgb(var(--accent-info-border))',  accent: 'rgb(var(--accent-info-text))' },
  success: { icon: CheckCircle2,  bg: 'rgb(var(--accent-ok-bg))',    border: 'rgb(var(--accent-ok-border))',    accent: 'rgb(var(--accent-ok-text))' },
  warning: { icon: AlertTriangle, bg: 'rgb(var(--accent-warn-bg))',  border: 'rgb(var(--accent-warn-border))',  accent: 'rgb(var(--accent-warn-text))' },
  error:   { icon: XCircle,       bg: 'rgb(var(--accent-err-bg))',   border: 'rgb(var(--accent-err-border))',   accent: 'rgb(var(--accent-err-text))' },
}

export function Toaster() {
  const { toasts, dismiss } = useToastStore()
  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2.5 pointer-events-none" aria-live="polite">
      {toasts.map(t => {
        const c = cfg[t.variant]
        const Icon = c.icon
        return (
          <div
            key={t.id}
            className="pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border shadow-xl min-w-[280px] max-w-sm"
            style={{ backgroundColor: c.bg, borderColor: c.border }}
          >
            <Icon size={17} className="flex-shrink-0 mt-0.5" style={{ color: c.accent }} />
            <div className="flex-1 min-w-0">
              {t.title && <p className="text-sm font-semibold" style={{ color: c.accent }}>{t.title}</p>}
              <p className="text-sm" style={{ color: c.accent }}>{t.message}</p>
            </div>
            <button onClick={() => dismiss(t.id)} className="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity" style={{ color: c.accent }}>
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
