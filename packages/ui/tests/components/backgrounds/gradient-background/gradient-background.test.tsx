import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { GradientBackground } from '../../../../source/components/backgrounds/gradient-background/index.js'

describe('GradientBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <GradientBackground ref={ref} className="custom" data-testid="subject">
        Content
      </GradientBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <GradientBackground className="custom" data-testid="subject">
        Content
      </GradientBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
