import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { beforeEach, describe, expect, it } from 'vitest'

import { CharactersBackground } from '../../../../source/components/backgrounds/characters-background/index.js'

describe('CharactersBackground', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: (query: string) => ({
        addEventListener: () => undefined,
        addListener: () => undefined,
        dispatchEvent: () => false,
        matches: false,
        media: query,
        onchange: null,
        removeEventListener: () => undefined,
        removeListener: () => undefined,
      }),
    })
  })

  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <CharactersBackground ref={ref} className="custom" data-testid="subject">
        Content
      </CharactersBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <CharactersBackground className="custom" data-testid="subject">
        Content
      </CharactersBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
