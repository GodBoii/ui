import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ShakeEffect } from '../../../../source/components/effects/shake-effect/index.js'

describe('ShakeEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <ShakeEffect ref={ref} className="custom" data-testid="subject">
        Content
      </ShakeEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <ShakeEffect className="custom" data-testid="subject">
        Content
      </ShakeEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
