import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

interface AlertProps {
  variant?: AlertVariant
  title?: string
  children: React.ReactNode
  dismissible?: boolean
  onDismiss?: () => void
  className?: string
}

const cfg: Record<AlertVariant, {
  icon: typeof Info, bg: string, text: string, border: string, iconColor: string
}> = {
  info:    { icon: Info,          bg: 'rgb(var(--accent-info-bg))',  text: 'rgb(var(--accent-info-text))',  border: 'rgb(var(--accent-info-border))',  iconColor: 'rgb(var(--accent-info-text))' },
  success: { icon: CheckCircle2,  bg: 'rgb(var(--accent-ok-bg))',    text: 'rgb(var(--accent-ok-text))',    border: 'rgb(var(--accent-ok-border))',    iconColor: 'rgb(var(--accent-ok-text))' },
  warning: { icon: AlertTriangle, bg: 'rgb(var(--accent-warn-bg))',  text: 'rgb(var(--accent-warn-text))',  border: 'rgb(var(--accent-warn-border))',  iconColor: 'rgb(var(--accent-warn-text))' },
  error:   { icon: XCircle,       bg: 'rgb(var(--accent-err-bg))',   text: 'rgb(var(--accent-err-text))',   border: 'rgb(var(--accent-err-border))',   iconColor: 'rgb(var(--accent-err-text))' },
}

export function Alert({ variant = 'info', title, children, dismissible, onDismiss, className = '' }: AlertProps) {
  const c = cfg[variant]
  const Icon = c.icon
  return (
    <div
      role="alert"
      className={`flex gap-3 p-4 rounded-xl border text-sm ${className}`}
      style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
    >
      <Icon size={16} className="flex-shrink-0 mt-0.5" style={{ color: c.iconColor }} />
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold mb-0.5">{title}</p>}
        <div className="leading-relaxed">{children}</div>
      </div>
      {dismissible && (
        <button onClick={onDismiss} className="flex-shrink-0 p-0.5 rounded opacity-60 hover:opacity-100 transition-opacity">
          <X size={14} />
        </button>
      )}
    </div>
  )
}
