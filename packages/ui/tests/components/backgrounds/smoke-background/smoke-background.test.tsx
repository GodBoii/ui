import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { SmokeBackground } from '../../../../source/components/backgrounds/smoke-background/index.js'

describe('SmokeBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <SmokeBackground ref={ref} className="custom" data-testid="subject">
        Content
      </SmokeBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <SmokeBackground className="custom" data-testid="subject">
        Content
      </SmokeBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
