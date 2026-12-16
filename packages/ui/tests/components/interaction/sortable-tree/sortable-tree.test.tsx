import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { SortableTree } from '../../../../source/components/interaction/sortable-tree/index.js'
it('moves the first item to the final destination without losing data', async () => {
  const user = userEvent.setup()
  const change = vi.fn()
  render(
    <SortableTree
      label="Tree"
      value={[
        { id: 'a', label: 'A', children: [{ id: 'b', label: 'B' }] },
        { id: 'c', label: 'C' },
      ]}
      onValueChange={change}
    />,
  )
  screen.getByRole('button', { name: 'A' }).focus()
  await user.keyboard('[Space]')
  await user.keyboard('[ArrowUp]')
  await user.keyboard('[Space]')
  await waitFor(() => {
    expect(change).toHaveBeenCalledWith([
      { id: 'c', label: 'C' },
      { id: 'a', label: 'A', children: [{ id: 'b', label: 'B' }] },
    ])
  })
})
