import { render } from '@testing-library/react'
import { expect, it } from 'vitest'

import { Connection } from '../../../../source/components/editor/connection/index.js'
it('places the decorative geometry in local coordinates', () => {
  const { container } = render(
    <Connection from={{ x: 0, y: 0 }} to={{ x: 40, y: 10 }} route="step" />,
  )
  expect(container.firstChild).toHaveAttribute('aria-hidden', 'true')
  expect(container.querySelector('path')).toHaveAttribute('d', 'M0 0 H20 V10 H40')
})
