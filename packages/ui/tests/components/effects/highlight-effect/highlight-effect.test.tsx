import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { HighlightEffect } from '../../../../source/components/effects/highlight-effect/index.js'

describe('HighlightEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <HighlightEffect ref={ref} className="custom" data-testid="subject">
        Content
      </HighlightEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <HighlightEffect className="custom" data-testid="subject">
        Content
      </HighlightEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
