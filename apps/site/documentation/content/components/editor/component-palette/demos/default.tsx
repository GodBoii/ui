import { ComponentPalette, DragDrop, type DragSource } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
  const [items, setItems] = useState<string[]>([])
  function add(item: DragSource) {
    setItems([...items, item.label])
  }

  return (
    <DragDrop.Root
      onDrop={({ source }) => {
        add(source)
      }}
    >
      <ComponentPalette
        items={[
          { id: 'heading', label: 'Heading' },
          { id: 'text', label: 'Text' },
        ]}
        onInsert={add}
      />
      <DragDrop.Droppable id="page" style={{ padding: 'var(--m4x-spacing-4)' }}>
        {items.join(' · ') || 'Empty page'}
      </DragDrop.Droppable>
      <DragDrop.Overlay>{(item) => item.label}</DragDrop.Overlay>
    </DragDrop.Root>
  )
}
