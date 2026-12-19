import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Highlight } from '../../../../source/components/effects/highlight/index.js'

describe('Highlight', () => {
  it('renders an aria-hidden surface element', () => {
    const { container } = render(
      <div>
        <Highlight />
      </div>,
    )

    const surface = container.querySelector('.m4x-animated-highlight')
    expect(surface).toBeInTheDocument()
    expect(surface).toHaveAttribute('aria-hidden', 'true')
  })

  it('merges a custom className', () => {
    const { container } = render(
      <div>
        <Highlight className="custom-highlight" />
      </div>,
    )

    expect(container.querySelector('.custom-highlight')).toBeInTheDocument()
  })
})
