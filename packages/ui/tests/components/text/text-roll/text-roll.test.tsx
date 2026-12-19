import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextRoll } from '../../../../source/components/text/text-roll/index.js'

describe('TextRoll', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextRoll ref={ref} className="custom" data-testid="subject">
        Hello
      </TextRoll>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextRoll className="custom" data-testid="subject">
        Hello
      </TextRoll>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
