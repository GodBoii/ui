import { describe, expect, it } from 'vitest'

import { material } from '../source/material.ts'
import {
  accents,
  answerOf,
  catalog,
  corners,
  findThemes,
  icons,
  presets,
  relatedThemes,
  shuffled,
  withAccent,
  withAnswer,
} from '../source/options.ts'
import { emptyTheme, fromCss, toCss } from '../source/theme.ts'

describe('theme editor choices', () => {
  it('answers a choice and says which answer a theme holds', () => {
    const sharp = withAnswer(emptyTheme, corners, 'none')

    expect(answerOf(emptyTheme, corners)).toBe('default')
    expect(answerOf(sharp, corners)).toBe('none')
    expect(answerOf({ ...sharp, shared: { '--m4x-radius-lg': '3px' } }, corners)).toBe(undefined)
    expect(withAnswer(sharp, corners, 'default').shared).toEqual({})
  })

  it('replaces semantic corner overrides when changing a preset', () => {
    const large = withAnswer(material, corners, 'large')
    const reset = withAnswer(material, corners, 'default')

    expect(large.shared['--m4x-radius-field']).toBe('var(--m4x-radius-lg)')
    expect(large.shared['--m4x-radius-action']).toBe('var(--m4x-radius-field)')
    expect(material.shared['--m4x-radius-action']).toBe('var(--m4x-radius-full)')
    expect(large.shared['--m4x-radius-surface']).toBe('var(--m4x-radius-xl)')
    expect(large.shared['--m4x-radius-overlay']).toBe('var(--m4x-radius-2xl)')
    expect(answerOf(large, corners)).toBe('large')
    expect(reset.shared['--m4x-radius-surface']).toBeUndefined()
    expect(reset.shared['--m4x-radius-action']).toBeUndefined()
    expect(reset.shared['--m4x-font-family']).toBe(material.shared['--m4x-font-family'])
  })

  it('sets the icon stroke only where a theme asks for it', () => {
    const bold = withAnswer(emptyTheme, icons, 'bold')

    expect(bold.shared).toEqual({ '--m4x-icon-stroke': '2.5' })
    expect(answerOf(bold, icons)).toBe('bold')
    expect(answerOf(emptyTheme, icons)).toBe('default')
    expect(catalog.find(({ theme }) => theme.name === 'default')?.theme.shared).toEqual({})
  })

  it('swaps the accent without losing other colors', () => {
    const own = { ...emptyTheme, light: { '--m4x-color-text': '#111' } }
    const blue = withAccent(own, accents[1]?.colors ?? { light: {}, dark: {} })
    const back = withAccent(blue, { light: {}, dark: {} })

    expect(blue.light['--m4x-color-primary']).toBe('#1d4ed8')
    expect(back.light).toEqual({ '--m4x-color-text': '#111' })
  })

  it('builds presets and random themes from the same choices', () => {
    expect(presets[0]).toMatchObject({ light: {}, dark: {}, shared: {} })
    expect(shuffled('x', () => 0).shared['--m4x-radius-lg']).toBe('0px')
  })

  it('offers themes that have their own name and survive their stylesheet', () => {
    expect(new Set(presets.map(({ name }) => name)).size).toBe(catalog.length)

    for (const theme of presets.slice(1)) {
      expect(fromCss(toCss(theme))).toEqual(theme)
    }
  })

  it('finds themes by words and by tag', () => {
    expect(findThemes(' MONOSPACED ', null).map(({ theme }) => theme.name)).toEqual(['phosphor'])
    expect(findThemes('', 'Dense').map(({ theme }) => theme.name)).toEqual(['graphite'])
    expect(findThemes('serif', 'Dense')).toEqual([])
  })
})

describe('related themes', () => {
  it('offers others that share a tag, never the theme itself', () => {
    const own = catalog.find(({ theme }) => theme.name === 'glass')?.tags ?? []
    const related = relatedThemes('glass')

    expect(related.length).toBeGreaterThan(0)
    expect(related.length).toBeLessThanOrEqual(3)

    for (const item of related) {
      expect(item.theme.name).not.toBe('glass')
      expect(item.tags.some((tag) => own.includes(tag))).toBe(true)
    }

    expect(relatedThemes('nope')).toEqual([])
  })
})
