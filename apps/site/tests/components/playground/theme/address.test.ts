import { catalog } from '@dotm4x/ui-themes/options'
import { encodeTheme } from '@dotm4x/ui-themes/theme'
import { describe, expect, it } from 'vitest'

import { themeFromHash } from '../../../../source/components/playground/theme/address.ts'

describe('themeFromHash', () => {
  it('reads a theme encoded in the address', () => {
    const item = catalog.find(({ theme }) => theme.name === 'glass')

    if (!item) {
      throw new Error('no glass theme')
    }

    expect(themeFromHash(`#theme=${encodeTheme(item.theme)}`)).toEqual(item.theme)
    expect(themeFromHash(`#theme=${encodeTheme(item.theme)}&code=abc`)).toEqual(item.theme)
    expect(themeFromHash(`#code=abc&theme=${encodeTheme(item.theme)}`)).toEqual(item.theme)
  })

  it('returns nothing for a missing or invalid theme', () => {
    expect(themeFromHash('')).toBeUndefined()
    expect(themeFromHash('#code=abc')).toBeUndefined()
    expect(themeFromHash('#theme=%E0%A4%A')).toBeUndefined()
  })
})
