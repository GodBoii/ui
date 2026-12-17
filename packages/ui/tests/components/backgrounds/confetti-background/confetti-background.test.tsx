import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ConfettiBackground } from '../../../../source/components/backgrounds/confetti-background/index.js'

describe('ConfettiBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <ConfettiBackground ref={ref} className="custom" data-testid="subject">
        Content
      </ConfettiBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <ConfettiBackground className="custom" data-testid="subject">
        Content
      </ConfettiBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
