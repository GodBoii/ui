import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { FloatEffect } from '../../../../source/components/effects/float-effect/index.js'

describe('FloatEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <FloatEffect ref={ref} className="custom" data-testid="subject">
        Content
      </FloatEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <FloatEffect className="custom" data-testid="subject">
        Content
      </FloatEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
