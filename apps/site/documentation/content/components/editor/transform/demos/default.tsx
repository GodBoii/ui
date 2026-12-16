import { Transform } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
  const [box, setBox] = useState({ x: 60, y: 60, width: 120, height: 64, angle: 0 })
  return (
    <div style={{ position: 'relative', width: 240, height: 180 }}>
      <Transform.Root value={box} onValueChange={setBox} minimum={32}>
        <Transform.Content label="Move title">Title</Transform.Content>
        <Transform.ResizeHandle label="Resize title" direction="se" />
        <Transform.RotateHandle label="Rotate title" />
      </Transform.Root>
    </div>
  )
}
