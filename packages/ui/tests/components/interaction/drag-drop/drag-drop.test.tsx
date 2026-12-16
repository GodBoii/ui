import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { expect, it, vi } from 'vitest'

import { DragDrop } from '../../../../source/components/interaction/drag-drop/index.js'

it('skips disabled and incompatible targets and preserves the payload', async () => {
  const user = userEvent.setup()
  const drop = vi.fn()
  render(
    <DragDrop.Root onDrop={drop}>
      <DragDrop.Draggable id="a" type="image" label="Photo" data={{ width: 80 }}>
        <DragDrop.Handle />
      </DragDrop.Draggable>
      <DragDrop.Droppable id="locked" disabled />
      <DragDrop.Droppable id="text" accepts={['text']} />
      <DragDrop.Droppable id="album" accepts={['image']} />
      <DragDrop.Overlay>{(item) => item.label}</DragDrop.Overlay>
    </DragDrop.Root>,
  )
  screen.getByRole('button').focus()
  await user.keyboard('[Space]')
  await user.keyboard('[ArrowDown]')
  await user.keyboard('[Enter]')
  await waitFor(() => {
    expect(drop).toHaveBeenCalledWith(
      expect.objectContaining({
        target: 'album',
        source: { id: 'a', label: 'Photo', type: 'image', data: { width: 80 } },
      }),
    )
  })
})
it('cancels without submitting', async () => {
  const user = userEvent.setup()
  const drop = vi.fn(),
    cancel = vi.fn()
  render(
    <DragDrop.Root onDrop={drop} onCancel={cancel}>
      <DragDrop.Draggable id="a" label="A">
        <DragDrop.Handle />
      </DragDrop.Draggable>
      <DragDrop.Droppable id="b" />
    </DragDrop.Root>,
  )
  const grip = screen.getByRole('button')
  grip.focus()
  await user.keyboard('[Space]')
  await user.keyboard('[ArrowDown][Escape]')
  expect(drop).not.toHaveBeenCalled()
  expect(cancel).toHaveBeenCalledOnce()
  expect(grip).toHaveFocus()
})

it('keeps keyboard instructions stable across server renders', () => {
  const tree = (
    <DragDrop.Root onDrop={vi.fn()}>
      <DragDrop.Draggable id="test" label="Card">
        <DragDrop.Handle />
      </DragDrop.Draggable>
    </DragDrop.Root>
  )
  const description = () => /aria-describedby="([^"]+)"/.exec(renderToString(tree))?.[1]
  const first = description()
  expect(first).toBeTruthy()
  expect(description()).toBe(first)
})
