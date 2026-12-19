import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { AuroraBackground } from '../../../../source/components/backgrounds/aurora-background/index.js'

describe('AuroraBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <AuroraBackground ref={ref} className="custom" data-testid="subject">
        Content
      </AuroraBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <AuroraBackground className="custom" data-testid="subject">
        Content
      </AuroraBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
