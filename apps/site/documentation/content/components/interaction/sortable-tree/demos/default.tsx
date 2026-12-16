import { type SortableNode, SortableTree } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
  const [nodes, setNodes] = useState<SortableNode[]>([
    { id: 'story', label: 'Story', children: [{ id: 'title', label: 'Title' }] },
    { id: 'photo', label: 'Photo' },
  ])
  return <SortableTree label="Document" value={nodes} onValueChange={setNodes} />
}
