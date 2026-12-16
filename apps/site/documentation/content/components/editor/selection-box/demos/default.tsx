import { SelectionBox } from '@dotm4x/ui'

export default function Example() {
  return (
    <div style={{ position: 'relative', width: 200, height: 100 }}>
      <SelectionBox bounds={{ x: 25, y: 20, width: 150, height: 60 }} />
    </div>
  )
}
