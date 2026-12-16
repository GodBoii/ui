import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { ComponentPalette } from '../../../../source/components/editor/component-palette/index.js'
it('inserts the original template without a drag', () => {
  const insert = vi.fn()
  const item = { id: 'a', label: 'Card', data: 42 }
  render(<ComponentPalette items={[item]} onInsert={insert} />)
  fireEvent.click(screen.getByText('Card'))
  expect(insert).toHaveBeenCalledWith(item)
})
