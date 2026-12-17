import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextWeightHover } from '../../../../source/components/text/text-weight-hover/index.js'

describe('TextWeightHover', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextWeightHover ref={ref} className="custom" data-testid="subject">
        Hello
      </TextWeightHover>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextWeightHover className="custom" data-testid="subject">
        Hello
      </TextWeightHover>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
