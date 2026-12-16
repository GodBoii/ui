import { render } from '@testing-library/react'
import { expect, it } from 'vitest'

import { SelectionBox } from '../../../../source/components/editor/selection-box/index.js'
it('places the decorative geometry in local coordinates', () => {
  const { container } = render(<SelectionBox bounds={{ x: -8, y: 0, width: 24, height: 20 }} />)
  expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  expect(container.firstChild).toHaveStyle({ left: '-8px', width: '24px' })
})
