import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { SpringEffect } from '../../../../source/components/effects/spring-effect/index.js'

describe('SpringEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <SpringEffect ref={ref} className="custom" data-testid="subject">
        Content
      </SpringEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <SpringEffect className="custom" data-testid="subject">
        Content
      </SpringEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
