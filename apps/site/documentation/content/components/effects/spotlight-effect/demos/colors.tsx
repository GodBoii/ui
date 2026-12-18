import { Card, Inline, SpotlightEffect } from '@dotm4x/ui'

export default function Colors() {
  return (
    <Inline gap={4}>
      <SpotlightEffect>
        <Card style={{ padding: '2rem 3rem' }}>
          <strong>Tint of the text</strong>
        </Card>
      </SpotlightEffect>
      <SpotlightEffect color="#6366f1">
        <Card style={{ padding: '2rem 3rem' }}>
          <strong>Indigo</strong>
        </Card>
      </SpotlightEffect>
    </Inline>
  )
}
