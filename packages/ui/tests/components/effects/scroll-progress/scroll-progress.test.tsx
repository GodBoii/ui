import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ScrollProgress } from '../../../../source/components/effects/scroll-progress/index.js'

describe('ScrollProgress', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(<ScrollProgress ref={ref} className="custom" data-testid="subject" />)

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(<ScrollProgress className="custom" data-testid="subject" />)

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
