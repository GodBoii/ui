import { describe, expect, it } from 'vitest'

import {
  contrast,
  decodeTheme,
  encodeTheme,
  fromCss,
  isColorToken,
  isModeToken,
  toCss,
  toThemeName,
} from '../source/theme.ts'

const theme = {
  name: 'acme',
  light: { '--m4x-color-primary': '#2563eb' },
  dark: { '--m4x-color-primary': '#60a5fa' },
  shared: { '--m4x-radius-lg': '0' },
}

describe('theme editor model', () => {
  it('writes a stylesheet and reads it back', () => {
    expect(toCss(theme)).toContain("[data-theme='acme'][data-mode='dark']")
    expect(fromCss(toCss(theme))).toEqual(theme)
    expect(decodeTheme(encodeTheme(theme))).toEqual(theme)
  })

  it('takes only safe variables of the system from pasted or shared text', () => {
    const read = fromCss(
      ':root { color: red; --m4x-color-text: url(https://x.test/a); --other: 1; --m4x-radius-sm: 2px }',
    )

    expect(read.shared).toEqual({ '--m4x-radius-sm': '2px' })
    expect(read.light).toEqual({})
    expect(decodeTheme('%E0%A4%A')).toBeUndefined()
    expect(toThemeName(" My Theme']{ ")).toBe('my-theme')
  })

  it('measures contrast as WCAG does', () => {
    expect(contrast([0, 0, 0], [255, 255, 255])).toBeCloseTo(21)
    expect(contrast([119, 119, 119], [255, 255, 255])).toBeCloseTo(4.48, 1)
  })
})

describe('variables that depend on the mode', () => {
  it('count the pictures laid over colors with the colors, and nothing else', () => {
    expect(isModeToken('--m4x-color-text')).toBe(true)
    expect(isModeToken('--m4x-image-background')).toBe(true)
    expect(isModeToken('--m4x-blur-floating')).toBe(false)
    expect(isColorToken('--m4x-image-background')).toBe(false)
  })

  it('keep a picture for each mode when a theme goes through its stylesheet', () => {
    const grid = {
      name: 'grid',
      light: { '--m4x-image-background': 'linear-gradient(red, white)' },
      dark: { '--m4x-image-background': 'linear-gradient(black, navy)' },
      shared: { '--m4x-blur-floating': '12px' },
    }

    expect(fromCss(toCss(grid))).toEqual(grid)
  })

  it('refuse a picture that loads an address', () => {
    const css = "[data-theme='x'] { --m4x-image-background: url(https://example.com/a.png); }"

    expect(fromCss(css).light).toEqual({})
  })
})
