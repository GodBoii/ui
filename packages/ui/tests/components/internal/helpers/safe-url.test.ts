import { describe, expect, it } from 'vitest'

import { safeUrl } from '../../../../source/components/internal/helpers/safe-url.js'

describe('safeUrl', () => {
  it('accepts web, mail, and phone addresses and addresses with no scheme', () => {
    for (const url of [
      'https://a.dev',
      'http://a.dev',
      'mailto:a@b.dev',
      'tel:+1',
      '/docs',
      '#top',
      'a/b',
    ]) {
      expect(safeUrl(url)).toBe(url)
    }
  })

  it('refuses schemes that run code, also when they are disguised', () => {
    for (const url of [
      'javascript:alert(1)',
      'JaVaScRiPt:alert(1)',
      ' java\tscript:alert(1)',
      'data:text/html,x',
      'vbscript:x',
    ]) {
      expect(safeUrl(url)).toBeUndefined()
    }
  })

  it('refuses an empty address', () => {
    expect(safeUrl('  ')).toBeUndefined()
  })

  it('lets an image load only from the web or from the same site', () => {
    expect(safeUrl('https://a.dev/x.png', true)).toBe('https://a.dev/x.png')
    expect(safeUrl('/x.png', true)).toBe('/x.png')
    expect(safeUrl('mailto:a@b.dev', true)).toBeUndefined()
    expect(safeUrl('data:image/png;base64,AAAA', true)).toBeUndefined()
  })
})
