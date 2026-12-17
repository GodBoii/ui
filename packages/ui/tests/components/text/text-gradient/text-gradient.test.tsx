import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextGradient } from '../../../../source/components/text/text-gradient/index.js'

describe('TextGradient', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextGradient ref={ref} className="custom" data-testid="subject">
        Hello
      </TextGradient>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextGradient className="custom" data-testid="subject">
        Hello
      </TextGradient>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
