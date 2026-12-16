import { SortableGrid } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
  const [items, setItems] = useState(['Cover', 'Summary', 'Gallery', 'Credits'])
  return <SortableGrid label="Sections" value={items} onValueChange={setItems} />
}
