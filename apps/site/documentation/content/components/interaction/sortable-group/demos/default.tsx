import { SortableGroup, type SortableList } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
  const [lists, setLists] = useState<SortableList[]>([
    { id: 'a', label: 'Drafts', items: ['Cover', 'Index'] },
    { id: 'b', label: 'Ready', items: [] },
  ])
  return <SortableGroup value={lists} onValueChange={setLists} />
}
