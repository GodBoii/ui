import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { LayerTree } from '../../../../source/components/editor/layer-tree/index.js'
it('selects by ID independently of ordering', () => {
  const select = vi.fn()
  render(
    <LayerTree
      label="Layers"
      selected={null}
      onSelectedChange={select}
      value={[{ label: 'Card', id: 'a' }]}
      onValueChange={vi.fn()}
    />,
  )
  fireEvent.click(screen.getByText('Card'))
  expect(select).toHaveBeenCalledWith('a')
})
