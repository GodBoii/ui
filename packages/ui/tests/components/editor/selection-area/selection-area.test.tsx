import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { SelectionArea } from '../../../../source/components/editor/selection-area/index.js'
it('selects backwards at scale and preserves earlier selections with Shift', () => {
  const change = vi.fn()
  render(
    <SelectionArea
      aria-label="Area"
      zoom={2}
      value={['a']}
      items={[
        { id: 'b', x: 15, y: 15, width: 10, height: 10 },
        { id: 'c', x: 50, y: 50, width: 10, height: 10 },
      ]}
      onValueChange={change}
    />,
  )
  const area = screen.getByLabelText('Area')
  fireEvent.pointerDown(area, { pointerId: 1, clientX: 40, clientY: 40, shiftKey: true, button: 0 })
  fireEvent.pointerMove(area, { pointerId: 1, clientX: 0, clientY: 0 })
  fireEvent.pointerUp(area, { pointerId: 1 })
  expect(change).toHaveBeenCalledWith(['a', 'b'])
})
