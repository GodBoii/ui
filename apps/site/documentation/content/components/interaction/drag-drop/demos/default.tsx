import { DragDrop } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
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
