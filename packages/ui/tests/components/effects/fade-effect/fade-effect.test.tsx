import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { FadeEffect } from '../../../../source/components/effects/fade-effect/index.js'

describe('FadeEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <FadeEffect ref={ref} className="custom" data-testid="subject">
        Content
      </FadeEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <FadeEffect className="custom" data-testid="subject">
        Content
      </FadeEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
