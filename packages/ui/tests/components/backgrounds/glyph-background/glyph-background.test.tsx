import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { GlyphBackground } from '../../../../source/components/backgrounds/glyph-background/index.js'

describe('GlyphBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <GlyphBackground ref={ref} className="custom" data-testid="subject">
        Content
      </GlyphBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <GlyphBackground className="custom" data-testid="subject">
        Content
      </GlyphBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
