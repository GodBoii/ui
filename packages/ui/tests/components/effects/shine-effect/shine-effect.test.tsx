import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ShineEffect } from '../../../../source/components/effects/shine-effect/index.js'

describe('ShineEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <ShineEffect ref={ref} className="custom" data-testid="subject">
        Content
      </ShineEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <ShineEffect className="custom" data-testid="subject">
        Content
      </ShineEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
