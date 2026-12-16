import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { Ruler } from '../../../../source/components/editor/ruler/index.js'
it('keeps the origin aligned as the viewport moves', () => {
  render(<Ruler offset={-75} length={200} zoom={2} interval={50} />)
  expect(screen.getByText('50')).toHaveStyle({ left: '25px' })
  expect(screen.queryByText('0')).toBeNull()
})
