interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  description?: string
  disabled?: boolean
  size?: 'sm' | 'md'
}

export function Toggle({ checked, onChange, label, description, disabled, size = 'md' }: ToggleProps) {
  const track = size === 'sm' ? 'w-8 h-4' : 'w-11 h-6'
  const thumb = size === 'sm'
    ? `w-3 h-3 ${checked ? 'translate-x-4' : 'translate-x-0.5'}`
    : `w-5 h-5 ${checked ? 'translate-x-5' : 'translate-x-0.5'}`

  return (
    <label className={`flex items-start gap-3 ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`
          relative inline-flex flex-shrink-0 ${track} rounded-full border-2 border-transparent
          transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2
          focus-visible:ring-offset-2 mt-0.5
          ${checked ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-600'}
        `}
        style={checked ? { backgroundColor: 'rgb(var(--p-600))' } : undefined}
      >
        <span
          className={`
            ${thumb} pointer-events-none inline-block rounded-full bg-white shadow-sm
            transform ring-0 transition duration-200 ease-in-out
          `}
        />
      </button>
      {(label || description) && (
        <div className="flex-1 min-w-0">
          {label && <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{label}</p>}
          {description && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{description}</p>}
        </div>
      )}
    </label>
  )
}
