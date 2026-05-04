import { useState, useRef, useEffect, useId } from 'react'
import { Check, ChevronDown, Search, X } from 'lucide-react'

export interface SelectOption {
  value: string
  label: string
  description?: string
  icon?: React.ReactNode
  disabled?: boolean
}

interface CustomSelectProps {
  value?: string
  onChange?: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  label?: string
  error?: string
  hint?: string
  searchable?: boolean
  clearable?: boolean
  disabled?: boolean
  className?: string
}

export function CustomSelect({
  value, onChange, options, placeholder = 'Seleccionar…',
  label, error, hint, searchable, clearable, disabled, className = '',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const id = useId()

  const selected = options.find(o => o.value === value)

  const filtered = query
    ? options.filter(o => o.label.toLowerCase().includes(query.toLowerCase()))
    : options

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false); setQuery('')
      }
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  useEffect(() => {
    if (open && searchable) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open, searchable])

  const handleSelect = (opt: SelectOption) => {
    if (opt.disabled) return
    onChange?.(opt.value)
    setOpen(false); setQuery('')
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChange?.('')
  }

  return (
    <div ref={ref} className={`w-full relative ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          {label}
        </label>
      )}

      {/* Trigger */}
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen(v => !v)}
        className={`
          w-full flex items-center justify-between gap-2 px-3 py-2 text-sm text-left
          rounded-xl border transition-all duration-150 outline-none
          bg-white dark:bg-[rgb(var(--dark-surface))]
          ${error
            ? 'border-red-400 dark:border-red-500'
            : open
              ? 'border-[rgb(var(--p-500))] shadow-[0_0_0_3px_rgb(var(--p-600)/0.15)]'
              : 'border-slate-200 dark:border-[rgb(var(--dark-border))] hover:border-slate-300 dark:hover:border-[rgb(var(--dark-muted))]'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        <span className="flex items-center gap-2 min-w-0 flex-1">
          {selected?.icon && <span className="flex-shrink-0">{selected.icon}</span>}
          <span className={`truncate ${selected ? 'text-slate-900 dark:text-[rgb(var(--dark-text))]' : 'text-slate-400 dark:text-[rgb(var(--dark-muted))]'}`}>
            {selected?.label ?? placeholder}
          </span>
        </span>
        <span className="flex items-center gap-1 flex-shrink-0">
          {clearable && selected && (
            <span onClick={handleClear} className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-[rgb(var(--dark-hover))] text-slate-400">
              <X size={12} />
            </span>
          )}
          <ChevronDown
            size={15}
            className={`text-slate-400 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {/* Dropdown */}
      {open && (
        <div className={`
          absolute z-50 w-full mt-1.5 rounded-xl border shadow-xl overflow-hidden
          bg-white dark:bg-[rgb(var(--dark-surface2))]
          border-slate-200 dark:border-[rgb(var(--dark-border))]
        `}>
          {searchable && (
            <div className="p-2 border-b border-slate-100 dark:border-[rgb(var(--dark-border))]">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Buscar…"
                  className="w-full pl-7 pr-3 py-1.5 text-xs rounded-lg !border-slate-100 dark:!border-[rgb(var(--dark-border))]"
                />
              </div>
            </div>
          )}
          <ul className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-slate-400 dark:text-[rgb(var(--dark-muted))] text-center">Sin resultados</li>
            ) : filtered.map(opt => (
              <li
                key={opt.value}
                onClick={() => handleSelect(opt)}
                className={`
                  flex items-center gap-2.5 px-3 py-2.5 text-sm cursor-pointer transition-colors select-none
                  ${opt.disabled ? 'opacity-40 cursor-not-allowed' : ''}
                  ${opt.value === value
                    ? 'font-medium'
                    : 'text-slate-700 dark:text-[rgb(var(--dark-text2))] hover:bg-slate-50 dark:hover:bg-[rgb(var(--dark-hover))]'
                  }
                `}
                style={opt.value === value ? { backgroundColor: 'rgb(var(--p-50))', color: 'rgb(var(--p-700))' } : undefined}
              >
                {opt.icon && <span className="flex-shrink-0">{opt.icon}</span>}
                <span className="flex-1 min-w-0">
                  <span className="block truncate">{opt.label}</span>
                  {opt.description && <span className="block text-xs opacity-60 truncate">{opt.description}</span>}
                </span>
                {opt.value === value && <Check size={13} style={{ color: 'rgb(var(--p-600))' }} className="flex-shrink-0" />}
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{hint}</p>}
    </div>
  )
}
