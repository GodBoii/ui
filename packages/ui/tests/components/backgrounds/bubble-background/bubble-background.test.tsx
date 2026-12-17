import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { BubbleBackground } from '../../../../source/components/backgrounds/bubble-background/index.js'

describe('BubbleBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <BubbleBackground ref={ref} className="custom" data-testid="subject">
        Content
      </BubbleBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <BubbleBackground className="custom" data-testid="subject">
        Content
      </BubbleBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
