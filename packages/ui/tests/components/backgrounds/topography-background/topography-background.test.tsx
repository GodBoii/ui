import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { TopographyBackground } from '../../../../source/components/backgrounds/topography-background/index.js'

describe('TopographyBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <TopographyBackground ref={ref} className="custom" data-testid="subject">
        Content
      </TopographyBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <TopographyBackground className="custom" data-testid="subject">
        Content
      </TopographyBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
