import { LayerTree, type SortableNode } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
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
