import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { Transform } from '../../../../source/components/editor/transform/index.js'

const value = { x: 0, y: 0, width: 100, height: 50, angle: 0 }
it('honors zoom, resize minimum and keyboard rotation', () => {
  const change = vi.fn()
  render(
    <Transform.Root value={value} zoom={2} minimum={48} onValueChange={change}>
      <Transform.Content label="Move">Label</Transform.Content>
      <Transform.ResizeHandle direction="n" label="Resize" />
      <Transform.RotateHandle label="Turn" />
    </Transform.Root>,
  )
  fireEvent.keyDown(screen.getByLabelText('Resize'), { key: 'ArrowDown', shiftKey: true })
  expect(change).toHaveBeenCalledWith({ ...value, y: 2, height: 48 })
  fireEvent.keyDown(screen.getByLabelText('Turn'), { key: 'ArrowLeft' })
  expect(change).toHaveBeenCalledWith({ ...value, angle: -1 })
  const move = screen.getByLabelText('Move')
  fireEvent.pointerDown(move, { button: 0, clientX: 0, clientY: 0, pointerId: 1 })
  fireEvent.pointerMove(move, { clientX: 24, clientY: 12, pointerId: 1 })
  expect(change).toHaveBeenCalledTimes(2)
  fireEvent.pointerUp(move, { pointerId: 1 })
  expect(change).toHaveBeenCalledWith({ ...value, x: 12, y: 6 })
})
it('discards pending changes on Escape', () => {
  const change = vi.fn()
  render(
    <Transform.Root value={value} onValueChange={change}>
      <Transform.Content label="Move">Label</Transform.Content>
    </Transform.Root>,
  )
  const move = screen.getByLabelText('Move')
  fireEvent.pointerDown(move, { button: 0, clientX: 0, clientY: 0, pointerId: 1 })
  fireEvent.pointerMove(move, { clientX: 24, clientY: 12, pointerId: 1 })
  expect(move.parentElement).toHaveStyle({ left: '24px' })
  fireEvent.keyDown(move, { key: 'Escape' })
  expect(move.parentElement).toHaveStyle({ left: '0px' })
  expect(change).not.toHaveBeenCalled()
})

it('renders only the requested controls and disables the group', () => {
  render(
    <Transform.Root value={value} disabled onValueChange={vi.fn()}>
      <Transform.ResizeHandles directions={['e', 'w']} getLabel={(direction) => direction} />
    </Transform.Root>,
  )
  expect(screen.getAllByRole('button')).toHaveLength(2)
  expect(screen.getByLabelText('e')).toBeDisabled()
})
