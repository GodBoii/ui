import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { RaysBackground } from '../../../../source/components/backgrounds/rays-background/index.js'

describe('RaysBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <RaysBackground ref={ref} className="custom" data-testid="subject">
        Content
      </RaysBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <RaysBackground className="custom" data-testid="subject">
        Content
      </RaysBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
