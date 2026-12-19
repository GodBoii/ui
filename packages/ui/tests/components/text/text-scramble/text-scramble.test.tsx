import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextScramble } from '../../../../source/components/text/text-scramble/index.js'

describe('TextScramble', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(
      <TextScramble ref={ref} className="custom" data-testid="subject">
        Hello
      </TextScramble>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextScramble className="custom" data-testid="subject">
        Hello
      </TextScramble>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
