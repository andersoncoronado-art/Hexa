import { useEffect, useRef, useState } from 'react'

export interface DropdownItem {
  label: string
  icon?: React.ReactNode
  onClick: () => void
  variant?: 'default' | 'danger'
  disabled?: boolean
  dividerBefore?: boolean
}

interface DropdownProps {
  trigger: React.ReactElement
  items: DropdownItem[]
  align?: 'left' | 'right'
}

export function Dropdown({ trigger, items, align = 'right' }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen(v => !v)} className="cursor-pointer">
        {trigger}
      </div>
      {open && (
        <div
          className={`absolute z-50 mt-1.5 min-w-[160px] rounded-xl shadow-xl border overflow-hidden
            ${align === 'right' ? 'right-0' : 'left-0'}
            bg-white dark:bg-[rgb(var(--dark-surface2))]
            border-slate-200 dark:border-[rgb(var(--dark-border))]`}
        >
          <div className="py-1">
            {items.map((item, i) => (
              <div key={i}>
                {item.dividerBefore && (
                  <div className="h-px mx-2 my-1 bg-slate-100 dark:bg-[rgb(var(--dark-border))]" />
                )}
                <button
                  onClick={() => { if (!item.disabled) { item.onClick(); setOpen(false) } }}
                  disabled={item.disabled}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm transition-colors
                    ${item.disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
                    ${item.variant === 'danger'
                      ? 'text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-700/60'
                    }`}
                >
                  {item.icon && <span className="flex-shrink-0 opacity-70">{item.icon}</span>}
                  {item.label}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
