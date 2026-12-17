import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextScroll } from '../../../../source/components/text/text-scroll/index.js'

describe('TextScroll', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextScroll ref={ref} className="custom" data-testid="subject">
        Hello
      </TextScroll>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextScroll className="custom" data-testid="subject">
        Hello
      </TextScroll>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
