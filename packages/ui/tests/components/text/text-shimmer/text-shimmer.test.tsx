import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextShimmer } from '../../../../source/components/text/text-shimmer/index.js'

describe('TextShimmer', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextShimmer ref={ref} className="custom" data-testid="subject">
        Hello
      </TextShimmer>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextShimmer className="custom" data-testid="subject">
        Hello
      </TextShimmer>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
