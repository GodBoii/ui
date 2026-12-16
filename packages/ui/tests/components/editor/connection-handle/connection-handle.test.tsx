import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { ConnectionHandle } from '../../../../source/components/editor/connection-handle/index.js'
it('exposes the current endpoint without accepting disabled presses', () => {
  const click = vi.fn()
  render(<ConnectionHandle active label="Input" disabled onClick={click} />)
  const port = screen.getByRole('button', { pressed: true })
  fireEvent.click(port)
  expect(click).not.toHaveBeenCalled()
})
