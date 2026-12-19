import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { DitherBackground } from '../../../../source/components/backgrounds/dither-background/index.js'

describe('DitherBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <DitherBackground ref={ref} className="custom" data-testid="subject">
        Content
      </DitherBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <DitherBackground className="custom" data-testid="subject">
        Content
      </DitherBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
