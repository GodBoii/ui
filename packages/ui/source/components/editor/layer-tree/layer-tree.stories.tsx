import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { type SortableNode } from '../../interaction/sortable-tree/index.js'

import { LayerTree } from './index.js'

function Example(): ReactElement {
  const [nodes, setNodes] = useState<SortableNode[]>([
    { id: 'story', label: 'Story', children: [{ id: 'title', label: 'Title' }] },
    { id: 'photo', label: 'Photo' },
  ])
  const [selected, select] = useState('title')
  return (
    <LayerTree
      label="Layers"
      selected={selected}
      onSelectedChange={select}
      value={nodes}
      onValueChange={setNodes}
    />
  )
}

const meta = {
  title: 'Components/LayerTree',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Select and reorder layers in a hierarchy.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
