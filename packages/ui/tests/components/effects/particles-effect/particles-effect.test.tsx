import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { ParticlesEffect } from '../../../../source/components/effects/particles-effect/index.js'

describe('ParticlesEffect', () => {
  it('renders, forwards its ref, and merges the class name', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <ParticlesEffect ref={ref} className="custom" data-testid="subject">
        Content
      </ParticlesEffect>,
    )

    const subject = screen.getByTestId('subject')

    expect(ref.current).toBe(subject)
    expect(subject).toHaveClass('custom')
  })

  it('unmounts without errors', () => {
    const { unmount } = render(
      <ParticlesEffect className="custom" data-testid="subject">
        Content
      </ParticlesEffect>,
    )

    expect(() => {
      unmount()
    }).not.toThrow()
  })
})
