function hexToHSL(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, Math.round(l * 100)]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h = 0
  switch (max) {
    case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
    case g: h = ((b - r) / d + 2) / 6; break
    case b: h = ((r - g) / d + 4) / 6; break
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

export function hslToHex(h: number, s: number, l: number): string {
  s /= 100; l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * c).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

export function hexToHSLExport(hex: string): [number, number, number] {
  return hexToHSL(hex)
}

function toRgbStr(hex: string): string {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ].join(' ')
}

export function generatePrimaryVars(hex: string): Record<string, string> {
  const [h, s] = hexToHSL(hex)
  const sat = (f: number) => Math.min(s * f, 100)

  // Primary palette
  const primary: Record<string, string> = {
    '--p-50':  toRgbStr(hslToHex(h, sat(0.25), 96)),
    '--p-100': toRgbStr(hslToHex(h, sat(0.40), 90)),
    '--p-200': toRgbStr(hslToHex(h, sat(0.55), 80)),
    '--p-300': toRgbStr(hslToHex(h, sat(0.70), 65)),
    '--p-400': toRgbStr(hslToHex(h, sat(0.85), 50)),
    '--p-500': toRgbStr(hslToHex(h, s, 38)),
    '--p-600': toRgbStr(hex),
    '--p-700': toRgbStr(hslToHex(h, s, 22)),
    '--p-800': toRgbStr(hslToHex(h, s, 14)),
    '--p-900': toRgbStr(hslToHex(h, s, 8)),
  }

  // Dark mode surfaces — tinted with primary hue, very desaturated
  const ds = Math.min(s * 0.15, 8) // very low saturation tint
  const dark: Record<string, string> = {
    '--dark-bg':       toRgbStr(hslToHex(h, ds, 7)),   // deepest bg
    '--dark-base':     toRgbStr(hslToHex(h, ds, 9)),   // body bg
    '--dark-surface':  toRgbStr(hslToHex(h, ds, 12)),  // card bg
    '--dark-surface2': toRgbStr(hslToHex(h, ds, 15)),  // elevated card
    '--dark-border':   toRgbStr(hslToHex(h, ds, 20)),  // borders
    '--dark-hover':    toRgbStr(hslToHex(h, ds, 18)),  // hover state
    '--dark-muted':    toRgbStr(hslToHex(h, ds, 40)),  // muted text
    '--dark-text':     toRgbStr(hslToHex(h, 5, 92)),   // main text
    '--dark-text2':    toRgbStr(hslToHex(h, 5, 65)),   // secondary text
  }

  // Accent: info/warning/success/danger with primary hue influence
  const accent: Record<string, string> = {
    '--accent-info-bg':    toRgbStr(hslToHex(210, 80, 95)),
    '--accent-info-text':  toRgbStr(hslToHex(210, 70, 40)),
    '--accent-info-border':toRgbStr(hslToHex(210, 60, 80)),
    '--accent-ok-bg':      toRgbStr(hslToHex(160, 60, 94)),
    '--accent-ok-text':    toRgbStr(hslToHex(160, 65, 30)),
    '--accent-ok-border':  toRgbStr(hslToHex(160, 50, 75)),
    '--accent-warn-bg':    toRgbStr(hslToHex(40, 90, 94)),
    '--accent-warn-text':  toRgbStr(hslToHex(35, 85, 35)),
    '--accent-warn-border':toRgbStr(hslToHex(40, 75, 75)),
    '--accent-err-bg':     toRgbStr(hslToHex(0, 75, 95)),
    '--accent-err-text':   toRgbStr(hslToHex(0, 70, 38)),
    '--accent-err-border': toRgbStr(hslToHex(0, 60, 78)),
  }

  return { ...primary, ...dark, ...accent }
}

const FONT_SIZES = { sm: '13px', md: '14px', lg: '16px' } as const

export function applyTheme(
  primaryColor: string,
  darkMode: boolean,
  fontSize: keyof typeof FONT_SIZES
): void {
  const root = document.documentElement
  const vars = generatePrimaryVars(primaryColor)
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v))
  root.style.setProperty('--base-font-size', FONT_SIZES[fontSize])
  // Also set the primary hue as a standalone var for scrollbar etc.
  const [h, s] = hexToHSL(primaryColor)
  root.style.setProperty('--p-h', String(h))
  root.style.setProperty('--p-s', `${s}%`)
  if (darkMode) root.classList.add('dark')
  else root.classList.remove('dark')
}
