import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { DragDrop, type DragSource } from '../../interaction/drag-drop/index.js'

import { ComponentPalette } from './index.js'

function Example(): ReactElement {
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

const meta = {
  title: 'Components/ComponentPalette',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Insert a template by dragging or activating its name.' } },
  },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
