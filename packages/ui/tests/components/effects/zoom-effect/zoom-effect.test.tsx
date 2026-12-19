import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ZoomEffect } from '../../../../source/components/effects/zoom-effect/index.js'

describe('ZoomEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <ZoomEffect ref={ref} className="custom" data-testid="subject">
        Content
      </ZoomEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <ZoomEffect className="custom" data-testid="subject">
        Content
      </ZoomEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
