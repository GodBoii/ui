import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextCounter } from '../../../../source/components/text/text-counter/index.js'

describe('TextCounter', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(<TextCounter ref={ref} className="custom" data-testid="subject" value={42} />)

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(<TextCounter className="custom" data-testid="subject" value={42} />)

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
