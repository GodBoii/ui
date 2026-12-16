import { Connection } from '@dotm4x/ui'

export default function Example() {
  return (
    <div style={{ position: 'relative', width: 220, height: 100 }}>
      <Connection from={{ x: 10, y: 10 }} to={{ x: 210, y: 90 }} route="step" />
    </div>
  )
}
