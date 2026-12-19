import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { SlideEffect } from '../../../../source/components/effects/slide-effect/index.js'

describe('SlideEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <SlideEffect ref={ref} className="custom" data-testid="subject">
        Content
      </SlideEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <SlideEffect className="custom" data-testid="subject">
        Content
      </SlideEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
