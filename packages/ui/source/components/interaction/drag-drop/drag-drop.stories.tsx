import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { DragDrop } from './index.js'

function Example(): ReactElement {
  const [archived, setArchived] = useState(false)
  return (
    <DragDrop.Root
      onDrop={() => {
        setArchived(true)
      }}
    >
      <DragDrop.Draggable
        id="draft"
        label="Move draft"
        type="document"
        stationary
        disabled={archived}
      >
        <DragDrop.Handle>Draft</DragDrop.Handle>
      </DragDrop.Draggable>
      <DragDrop.Droppable
        id="archive"
        accepts={['document']}
        style={{ padding: 'var(--m4x-spacing-4)' }}
      >
        {archived ? 'Draft archived' : 'Archive'}
      </DragDrop.Droppable>
      <DragDrop.Overlay>Draft</DragDrop.Overlay>
    </DragDrop.Root>
  )
}

const meta = {
  title: 'Components/DragDrop',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Transfer an item between named destinations.' } },
  },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
