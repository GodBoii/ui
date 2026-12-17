import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { BlurEffect } from '../../../../source/components/effects/blur-effect/index.js'

describe('BlurEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <BlurEffect ref={ref} className="custom" data-testid="subject">
        Content
      </BlurEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <BlurEffect className="custom" data-testid="subject">
        Content
      </BlurEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
