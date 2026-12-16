import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { SortableGrid } from '../../../../source/components/interaction/sortable-grid/index.js'
it('moves the first item to the final destination without losing data', async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(<SortableGrid value={['A', 'B']} label="Grid" onValueChange={change} />)
  screen.getByRole('button', { name: 'A' }).focus()
  await user.keyboard('[Space]')
  await user.keyboard('[ArrowUp]')
  await user.keyboard('[Space]')
  await waitFor(() => {
    expect(change).toHaveBeenCalledWith(['B', 'A'])
  })
})
