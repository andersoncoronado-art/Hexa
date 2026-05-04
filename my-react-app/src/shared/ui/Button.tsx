import { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
type Size    = 'xs' | 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  icon?: React.ReactNode
  iconRight?: React.ReactNode
}

const variantClasses: Record<Variant, string> = {
  primary:   'text-white hover:opacity-90',
  secondary: 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600',
  ghost:     'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700',
  danger:    'bg-red-600 text-white hover:bg-red-700',
  outline:   'border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700',
}

const sizeClasses: Record<Size, string> = {
  xs: 'px-2.5 py-1   text-xs  gap-1.5 rounded-md',
  sm: 'px-3   py-1.5 text-xs  gap-1.5 rounded-lg',
  md: 'px-4   py-2   text-sm  gap-2   rounded-lg',
  lg: 'px-5   py-2.5 text-sm  gap-2   rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary', size = 'md', loading, icon, iconRight,
  className = '', children, disabled, ...props
}, ref) => {
  const isPrimary = variant === 'primary'
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center font-medium transition-all duration-150
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantClasses[variant]} ${sizeClasses[size]} ${className}
      `}
      style={isPrimary ? { backgroundColor: 'rgb(var(--p-600))' } : undefined}
      {...props}
    >
      {loading ? <Loader2 size={14} className="animate-spin flex-shrink-0" /> : icon}
      {children}
      {!loading && iconRight}
    </button>
  )
})
Button.displayName = 'Button'
