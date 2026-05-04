import { useState, useCallback } from 'react'
import { Check } from 'lucide-react'
import { hslToHex, hexToHSLExport } from '@/shared/utils/color.utils'

interface ColorPickerProps {
  value: string
  onChange: (hex: string) => void
  label?: string
  presets?: string[]
  className?: string
}

const DEFAULT_PRESETS = [
  '#006941', '#0ea5e9', '#6366f1', '#ec4899',
  '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6',
  '#f97316', '#84cc16', '#06b6d4', '#64748b',
]

export function ColorPicker({ value, onChange, label, presets = DEFAULT_PRESETS, className = '' }: ColorPickerProps) {
  const [h, s, l] = hexToHSLExport(value)
  const [hue, setHue] = useState(h)
  const [sat, setSat] = useState(s)

  const handleHueChange = useCallback((newH: number) => {
    setHue(newH)
    onChange(hslToHex(newH, sat, l))
  }, [sat, l, onChange])

  const handleSatChange = useCallback((newS: number) => {
    setSat(newS)
    onChange(hslToHex(hue, newS, l))
  }, [hue, l, onChange])

  const handleHexInput = (hex: string) => {
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
      onChange(hex)
      const [nh, ns] = hexToHSLExport(hex)
      setHue(nh); setSat(ns)
    }
  }

  const hueGradient = `linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)`
  const satGradient = `linear-gradient(to right, hsl(${hue}, 0%, ${l}%), hsl(${hue}, 100%, ${l}%))`

  return (
    <div className={`space-y-3 ${className}`}>
      {label && <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</p>}

      {/* Preview */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl border-2 border-white shadow-md flex-shrink-0"
          style={{ backgroundColor: value, boxShadow: `0 0 0 1px rgb(0 0 0 / 0.1), 0 2px 8px ${value}50` }}
        />
        <input
          type="text"
          defaultValue={value}
          key={value}
          onBlur={e => handleHexInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleHexInput((e.target as HTMLInputElement).value)}
          placeholder="#000000"
          className="flex-1 font-mono text-sm uppercase"
          maxLength={7}
        />
      </div>

      {/* Hue slider */}
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">Tono</p>
        <div className="relative h-3 rounded-full cursor-pointer" style={{ background: hueGradient }}>
          <input
            type="range"
            min={0} max={360} value={hue}
            onChange={e => handleHueChange(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-md pointer-events-none"
            style={{ left: `calc(${(hue / 360) * 100}% - 8px)`, backgroundColor: `hsl(${hue}, 100%, 50%)` }}
          />
        </div>
      </div>

      {/* Saturation slider */}
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">Saturación</p>
        <div className="relative h-3 rounded-full cursor-pointer" style={{ background: satGradient }}>
          <input
            type="range"
            min={0} max={100} value={sat}
            onChange={e => handleSatChange(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-md pointer-events-none"
            style={{ left: `calc(${sat}% - 8px)`, backgroundColor: hslToHex(hue, sat, l) }}
          />
        </div>
      </div>

      {/* Presets */}
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Presets</p>
        <div className="flex flex-wrap gap-2">
          {presets.map(preset => (
            <button
              key={preset}
              type="button"
              onClick={() => { onChange(preset); const [ph, ps] = hexToHSLExport(preset); setHue(ph); setSat(ps) }}
              className="w-7 h-7 rounded-lg border-2 transition-all hover:scale-110 flex items-center justify-center"
              style={{
                backgroundColor: preset,
                borderColor: preset === value ? 'white' : 'transparent',
                boxShadow: preset === value ? `0 0 0 2px ${preset}` : 'none',
              }}
              title={preset}
            >
              {preset === value && <Check size={12} className="text-white drop-shadow" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
