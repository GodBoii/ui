import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { MetaballsBackground } from '../../../../source/components/backgrounds/metaballs-background/index.js'

describe('MetaballsBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <MetaballsBackground ref={ref} className="custom" data-testid="subject">
        Content
      </MetaballsBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <MetaballsBackground className="custom" data-testid="subject">
        Content
      </MetaballsBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
