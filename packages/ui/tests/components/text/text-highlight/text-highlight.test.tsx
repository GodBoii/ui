import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextHighlight } from '../../../../source/components/text/text-highlight/index.js'

describe('TextHighlight', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextHighlight ref={ref} className="custom" data-testid="subject">
        Hello
      </TextHighlight>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextHighlight className="custom" data-testid="subject">
        Hello
      </TextHighlight>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
