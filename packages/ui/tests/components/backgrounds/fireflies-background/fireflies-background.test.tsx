import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { FirefliesBackground } from '../../../../source/components/backgrounds/fireflies-background/index.js'

describe('FirefliesBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <FirefliesBackground ref={ref} className="custom" data-testid="subject">
        Content
      </FirefliesBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <FirefliesBackground className="custom" data-testid="subject">
        Content
      </FirefliesBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
