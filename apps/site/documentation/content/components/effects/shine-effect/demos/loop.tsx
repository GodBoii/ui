import { Card, ShineEffect } from '@dotm4x/ui'

export default function Loop() {
  return (
    <ShineEffect loop>
      <Card style={{ padding: '2rem 3rem' }}>
        <strong>Always shining</strong>
      </Card>
    </ShineEffect>
  )
}
