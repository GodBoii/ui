import { Button, SelectionArea } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
  const [ids, setIds] = useState<string[]>([])
  const items = ['A', 'B'].map((id, i) => ({ id, x: 30 + i * 100, y: 50, width: 64, height: 40 }))
  return (
    <SelectionArea
      style={{ width: 240, height: 140 }}
      items={items}
      value={ids}
      onValueChange={setIds}
    >
      {items.map(({ id, x, y, width, height }) => (
        <Button
          key={id}
          aria-pressed={ids.includes(id)}
          variant={ids.includes(id) ? 'primary' : 'outline'}
          onClick={() => {
            setIds(ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])
          }}
          style={{ position: 'absolute', left: x, top: y, width, height }}
        >
          {id}
        </Button>
      ))}
    </SelectionArea>
  )
}
