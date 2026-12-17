import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { MagneticEffect } from '../../../../source/components/effects/magnetic-effect/index.js'

describe('MagneticEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <MagneticEffect ref={ref} className="custom" data-testid="subject">
        Content
      </MagneticEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <MagneticEffect className="custom" data-testid="subject">
        Content
      </MagneticEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
