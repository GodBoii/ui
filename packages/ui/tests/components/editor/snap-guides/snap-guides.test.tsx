import { render } from '@testing-library/react'
import { expect, it } from 'vitest'

import { SnapGuides } from '../../../../source/components/editor/snap-guides/index.js'
it('places the decorative geometry in local coordinates', () => {
  const { container } = render(<SnapGuides x={[1, 1, 2]} y={[2]} />)
  expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  expect(container.firstElementChild?.childElementCount).toBe(3)
})
