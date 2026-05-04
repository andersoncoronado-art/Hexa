interface DividerProps {
  label?: string
  className?: string
}

export function Divider({ label, className = '' }: DividerProps) {
  if (!label) return <hr className={`border-t border-slate-100 dark:border-[rgb(var(--dark-border))] my-4 ${className}`} />
  return (
    <div className={`relative flex items-center my-4 ${className}`}>
      <div className="flex-1 border-t border-slate-100 dark:border-[rgb(var(--dark-border))]" />
      <span className="mx-3 text-xs font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap">{label}</span>
      <div className="flex-1 border-t border-slate-100 dark:border-[rgb(var(--dark-border))]" />
    </div>
  )
}
