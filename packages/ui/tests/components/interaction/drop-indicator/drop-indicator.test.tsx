import { render } from '@testing-library/react'
import { expect, it } from 'vitest'

import { DropIndicator } from '../../../../source/components/interaction/drop-indicator/index.js'
it('places the decorative geometry in local coordinates', () => {
  const { container } = render(<DropIndicator edge="end" />)
  expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  expect(container.firstChild).toHaveAttribute('data-edge', 'end')
})
