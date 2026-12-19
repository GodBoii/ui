import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ClickEffect } from '../../../../source/components/effects/click-effect/index.js'

describe('ClickEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <ClickEffect ref={ref} className="custom" data-testid="subject">
        Content
      </ClickEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <ClickEffect className="custom" data-testid="subject">
        Content
      </ClickEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
