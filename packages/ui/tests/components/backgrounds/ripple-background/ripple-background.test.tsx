import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { RippleBackground } from '../../../../source/components/backgrounds/ripple-background/index.js'

describe('RippleBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <RippleBackground ref={ref} className="custom" data-testid="subject">
        Content
      </RippleBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <RippleBackground className="custom" data-testid="subject">
        Content
      </RippleBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
