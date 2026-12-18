import { Badge, Inline, Spacer } from '@dotm4x/ui'

export default function Equal() {
  return (
    <Inline wrap={false} style={{ inlineSize: '100%' }}>
      <Badge>Start</Badge>
      <Spacer />
      <Badge variant="secondary">Middle</Badge>
      <Spacer />
      <Badge variant="outline">End</Badge>
    </Inline>
  )
}
