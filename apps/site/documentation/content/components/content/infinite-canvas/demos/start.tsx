import { Badge, Card, InfiniteCanvas, Inline, Text } from '@dotm4x/ui'

export default function Start() {
  return (
    <InfiniteCanvas style={{ height: '22rem' }} fitOnMount>
      <InfiniteCanvas.Background />
      <InfiniteCanvas.Content>
        <Inline gap={4} wrap={false} style={{ padding: '2rem', inlineSize: '48rem' }}>
          {['Idea', 'Draft', 'Review', 'Ship'].map((step) => (
            <Card key={step} style={{ padding: '1.5rem', flex: 1 }}>
              <Badge>{step}</Badge>
              <Text tone="muted">Starts with all of it in view.</Text>
            </Card>
          ))}
        </Inline>
      </InfiniteCanvas.Content>
      <InfiniteCanvas.Controls />
    </InfiniteCanvas>
  )
}
