import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { MarqueeEffect } from '../../../../source/components/effects/marquee-effect/index.js'

describe('MarqueeEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <MarqueeEffect ref={ref} className="custom" data-testid="subject">
        Content
      </MarqueeEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <MarqueeEffect className="custom" data-testid="subject">
        Content
      </MarqueeEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
