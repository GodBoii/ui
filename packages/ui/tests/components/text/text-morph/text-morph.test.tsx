import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextMorph } from '../../../../source/components/text/text-morph/index.js'

describe('TextMorph', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(<TextMorph ref={ref} className="custom" data-testid="subject" words={['one', 'two']} />)

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextMorph className="custom" data-testid="subject" words={['one', 'two']} />,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
