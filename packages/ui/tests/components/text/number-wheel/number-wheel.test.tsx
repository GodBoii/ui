import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { NumberWheel } from '../../../../source/components/text/number-wheel/index.js'

describe('NumberWheel', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(<NumberWheel ref={ref} className="custom" data-testid="subject" value={42} />)

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(<NumberWheel className="custom" data-testid="subject" value={42} />)

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
