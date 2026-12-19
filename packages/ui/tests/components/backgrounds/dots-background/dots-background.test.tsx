import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { DotsBackground } from '../../../../source/components/backgrounds/dots-background/index.js'

describe('DotsBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <DotsBackground ref={ref} className="custom" data-testid="subject">
        Content
      </DotsBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <DotsBackground className="custom" data-testid="subject">
        Content
      </DotsBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
