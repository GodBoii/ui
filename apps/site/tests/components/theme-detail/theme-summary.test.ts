import { catalog } from '@dotm4x/ui-themes/options'
import { emptyTheme } from '@dotm4x/ui-themes/theme'
import { describe, expect, it } from 'vitest'

import {
  familyName,
  pixelsOf,
  summarize,
} from '../../../source/components/theme-detail/theme-summary.ts'

const themed = (name: string) => {
  const item = catalog.find(({ theme }) => theme.name === name)

  if (!item) {
    throw new Error(`no ${name} theme`)
  }

  return item.theme
}

describe('theme summary', () => {
  it('reads the name of a family from its stack', () => {
    expect(familyName("'Space Grotesk', sans-serif")).toBe('Space Grotesk')
    expect(familyName("'Geist Variable', system-ui, sans-serif")).toBe('Geist')
    expect(familyName('system-ui, sans-serif')).toBe('system-ui')
  })

  it('reads a length in pixels, and nothing from what is not one', () => {
    expect(pixelsOf('0.625rem')).toBe(10)
    expect(pixelsOf('3px')).toBe(3)
    expect(pixelsOf('0')).toBe(0)
    expect(pixelsOf('var(--x)')).toBeNaN()
  })

  it('describes what dotm4x/ui holds for a theme that says nothing', () => {
    const summary = summarize(emptyTheme, 'light')

    expect(summary.faces.map(({ name }) => name)).toEqual(['Geist', 'Geist Mono'])
    expect(summary.colors.find(({ label }) => label === 'Primary')?.value).toBe('#262626')
    expect(summary.character).toEqual(['Rounded', 'Normal', 'Normal', 'Soft shadows'])
    expect(summary.pictures).toEqual([])
  })

  it('shows the colors of the mode that is asked for', () => {
    const light = summarize(themed('pocket'), 'light').colors
    const dark = summarize(themed('pocket'), 'dark').colors

    expect(light.find(({ label }) => label === 'Background')?.value).toBe('#9bbc0f')
    expect(dark.find(({ label }) => label === 'Background')?.value).toBe('#0f380f')
  })

  it('tells the headings from the text only when they differ', () => {
    expect(summarize(themed('brutal'), 'light').faces.map(({ label }) => label)).toEqual([
      'Text',
      'Headings',
      'Code',
    ])
    expect(summarize(themed('mica'), 'light').faces.map(({ label }) => label)).toEqual([
      'Text',
      'Code',
    ])
  })

  it('names how themes feel from the variables they set', () => {
    expect(summarize(themed('graphite'), 'light').character).toEqual([
      'Square',
      'Compact',
      'Snappy',
      'Soft shadows',
    ])
    expect(summarize(themed('brutal'), 'light').depth.name).toBe('Hard shadows')
    expect(summarize(themed('neon'), 'dark').depth.name).toBe('Glow')
    expect(summarize(themed('swiss'), 'light').depth.name).toBe('Flat')
    expect(summarize(themed('moss'), 'light').motion.name).toBe('Calm')
    expect(summarize(themed('clay'), 'light').density.name).toBe('Roomy')
  })

  it('says when menus blur and when a theme lays a picture over a color', () => {
    expect(summarize(themed('glass'), 'light').depth.detail).toContain('18px')
    expect(summarize(themed('mica'), 'light').depth.detail).toContain('12px')
    expect(summarize(themed('swiss'), 'light').depth.detail).toBe('Menus stay solid')
    expect(summarize(themed('vapor'), 'dark').pictures).toEqual([
      'A gradient on the main action',
      'A pattern behind the page',
    ])
    expect(summarize(themed('blueprint'), 'dark').pictures).toEqual(['A pattern behind the page'])
  })
})
