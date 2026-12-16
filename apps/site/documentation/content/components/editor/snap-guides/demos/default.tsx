import { SnapGuides } from '@dotm4x/ui'

export default function Example() {
  return (
    <div style={{ position: 'relative', width: 220, height: 120 }}>
      <SnapGuides x={[60, 160]} y={[60]} />
    </div>
  )
}
