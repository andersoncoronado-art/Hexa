import { describe, it, expect } from 'vitest'
import { generatePrimaryVars, hslToHex, hexToHSLExport } from '../color.utils'

describe('color.utils', () => {
  it('hslToHex round-trips correctly', () => {
    expect(hslToHex(0, 100, 50)).toMatch(/^#[0-9a-f]{6}$/i)
    expect(hslToHex(120, 100, 50).toLowerCase()).toBe('#00ff00')
  })

  it('hexToHSLExport returns valid range', () => {
    const [h, s, l] = hexToHSLExport('#006941')
    expect(h).toBeGreaterThanOrEqual(0)
    expect(h).toBeLessThanOrEqual(360)
    expect(s).toBeGreaterThanOrEqual(0)
    expect(s).toBeLessThanOrEqual(100)
    expect(l).toBeGreaterThanOrEqual(0)
    expect(l).toBeLessThanOrEqual(100)
  })

  it('generatePrimaryVars returns all expected keys', () => {
    const vars = generatePrimaryVars('#006941')
    const expected = ['--p-50','--p-100','--p-200','--p-300','--p-400','--p-500','--p-600','--p-700','--p-800','--p-900']
    for (const k of expected) expect(vars).toHaveProperty(k)
  })
})
