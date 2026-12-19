import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it } from 'vitest'

import { localeContext, useLocale } from '../../../../source/components/internal/i18n/context.js'

describe('useLocale', () => {
  it('is undefined without a provider', () => {
    const { result } = renderHook(() => useLocale())

    expect(result.current).toBeUndefined()
  })

  it('returns the language of the closest provider', () => {
    const wrapper = ({ children }: { children: ReactNode }): ReactNode => (
      <localeContext.Provider value="es">{children}</localeContext.Provider>
    )

    const { result } = renderHook(() => useLocale(), { wrapper })

    expect(result.current).toBe('es')
  })
})
