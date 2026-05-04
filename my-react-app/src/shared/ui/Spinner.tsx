type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg'

interface SpinnerProps {
  size?: SpinnerSize
  className?: string
  label?: string
}

const sizes: Record<SpinnerSize, string> = {
  xs: 'w-3 h-3 border',
  sm: 'w-4 h-4 border-2',
  md: 'w-6 h-6 border-2',
  lg: 'w-8 h-8 border-[3px]',
}

export function Spinner({ size = 'md', className = '', label }: SpinnerProps) {
  return (
    <span className={`inline-flex flex-col items-center gap-2 ${className}`} role="status" aria-label={label ?? 'Loading'}>
      <span
        className={`${sizes[size]} rounded-full border-slate-200 dark:border-slate-600 animate-spin`}
        style={{ borderTopColor: 'rgb(var(--p-600))' }}
      />
      {label && <span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>}
    </span>
  )
}

export function FullPageSpinner({ label }: { label?: string }) {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[200px]">
      <Spinner size="lg" label={label} />
    </div>
  )
}
