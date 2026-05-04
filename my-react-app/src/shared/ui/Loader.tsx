interface LoaderProps {
  fullPage?: boolean
  label?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { ring: 'w-6 h-6 border-2', text: 'text-xs' },
  md: { ring: 'w-10 h-10 border-2', text: 'text-sm' },
  lg: { ring: 'w-14 h-14 border-[3px]', text: 'text-base' },
}

export function Loader({ fullPage, label, size = 'md' }: LoaderProps) {
  const s = sizes[size]
  const inner = (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <div className={`${s.ring} rounded-full border-slate-200 dark:border-slate-700 animate-spin`}
          style={{ borderTopColor: 'rgb(var(--p-600))' }} />
        <div className={`absolute inset-0 ${s.ring} rounded-full border-transparent`}
          style={{ borderTopColor: 'rgb(var(--p-300) / 0.4)', animationDuration: '1.5s' }} />
      </div>
      {label && <p className={`${s.text} text-slate-500 dark:text-slate-400 font-medium`}>{label}</p>}
    </div>
  )
  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ backgroundColor: 'rgb(var(--dark-base) / 0.7)' }}>
        {inner}
      </div>
    )
  }
  return <div className="flex items-center justify-center py-12">{inner}</div>
}
