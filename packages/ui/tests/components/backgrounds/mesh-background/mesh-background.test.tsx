import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { MeshBackground } from '../../../../source/components/backgrounds/mesh-background/index.js'

describe('MeshBackground', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <MeshBackground ref={ref} className="custom" data-testid="subject">
        Content
      </MeshBackground>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <MeshBackground className="custom" data-testid="subject">
        Content
      </MeshBackground>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
