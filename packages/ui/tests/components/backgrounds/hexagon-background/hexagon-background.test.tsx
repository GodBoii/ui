import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { HexagonBackground } from '../../../../source/components/backgrounds/hexagon-background/index.js'

describe('HexagonBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <HexagonBackground ref={ref} className="custom" data-testid="subject">
        Content
      </HexagonBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <HexagonBackground className="custom" data-testid="subject">
        Content
      </HexagonBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
