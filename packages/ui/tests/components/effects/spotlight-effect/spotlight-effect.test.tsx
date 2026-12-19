import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { SpotlightEffect } from '../../../../source/components/effects/spotlight-effect/index.js'

describe('SpotlightEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <SpotlightEffect ref={ref} className="custom" data-testid="subject">
        Content
      </SpotlightEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <SpotlightEffect className="custom" data-testid="subject">
        Content
      </SpotlightEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
