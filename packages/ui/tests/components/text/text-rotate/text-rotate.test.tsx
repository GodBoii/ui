import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TextRotate } from '../../../../source/components/text/text-rotate/index.js'

describe('TextRotate', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLSpanElement>()

    render(<TextRotate ref={ref} className="custom" data-testid="subject" words={['one', 'two']} />)

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TextRotate className="custom" data-testid="subject" words={['one', 'two']} />,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
