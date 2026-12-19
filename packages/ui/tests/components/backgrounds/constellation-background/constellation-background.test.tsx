import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ConstellationBackground } from '../../../../source/components/backgrounds/constellation-background/index.js'

describe('ConstellationBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <ConstellationBackground ref={ref} className="custom" data-testid="subject">
        Content
      </ConstellationBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <ConstellationBackground className="custom" data-testid="subject">
        Content
      </ConstellationBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
