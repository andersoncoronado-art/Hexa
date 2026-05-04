interface ProgressProps {
  value: number      // 0–100
  max?: number
  size?: 'xs' | 'sm' | 'md'
  label?: string
  showValue?: boolean
  variant?: 'primary' | 'success' | 'warning' | 'error'
  className?: string
}

const heights = { xs: 'h-1', sm: 'h-2', md: 'h-3' }
const variantColors: Record<string, { bar: string; track: string }> = {
  primary: { bar: 'rgb(var(--p-600))', track: 'rgb(var(--p-100))' },
  success: { bar: '#10b981', track: '#d1fae5' },
  warning: { bar: '#f59e0b', track: '#fef3c7' },
  error:   { bar: '#ef4444', track: '#fee2e2' },
}

export function Progress({ value, max = 100, size = 'sm', label, showValue, variant = 'primary', className = '' }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const c = variantColors[variant]
  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between mb-1.5">
          {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</span>}
          {showValue && <span className="text-xs text-slate-500 dark:text-slate-500">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full ${heights[size]} rounded-full overflow-hidden`} style={{ backgroundColor: c.track }}>
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%`, backgroundColor: c.bar }}
        />
      </div>
    </div>
  )
}
