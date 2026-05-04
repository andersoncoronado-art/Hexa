type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'slate' | 'outline'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  dot?: boolean
  className?: string
}

const variants: Record<BadgeVariant, string> = {
  primary: '',   // uses CSS var
  success: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
  warning: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  danger:  'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  slate:   'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300',
  outline: 'border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300',
}

export function Badge({ variant = 'slate', children, dot, className = '' }: BadgeProps) {
  const isPrimary = variant === 'primary'
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium
        ${isPrimary ? '' : variants[variant]} ${className}
      `}
      style={isPrimary ? { backgroundColor: 'rgb(var(--p-50))', color: 'rgb(var(--p-700))' } : undefined}
    >
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={isPrimary ? { backgroundColor: 'rgb(var(--p-600))' } : { backgroundColor: 'currentColor' }}
        />
      )}
      {children}
    </span>
  )
}
