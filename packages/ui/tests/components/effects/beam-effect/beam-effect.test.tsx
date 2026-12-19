import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { BeamEffect } from '../../../../source/components/effects/beam-effect/index.js'

describe('BeamEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <BeamEffect ref={ref} className="custom" data-testid="subject">
        Content
      </BeamEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <BeamEffect className="custom" data-testid="subject">
        Content
      </BeamEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
