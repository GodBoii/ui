import { Card, Inline, TiltEffect } from '@dotm4x/ui'

export default function Strength() {
  return (
    <Inline gap={6}>
      {[6, 18, 30].map((max) => (
        <TiltEffect key={max} max={max}>
          <Card style={{ padding: '1.5rem 2rem' }}>
            <strong>max {max}</strong>
          </Card>
        </TiltEffect>
      ))}
    </Inline>
  )
}
