import { Badge, Inline, Stack, Text } from '@dotm4x/ui'

const justifies = ['start', 'center', 'end', 'between'] as const

export default function Spread() {
  return (
    <Stack gap={3} style={{ inlineSize: '100%' }}>
      {justifies.map((justify) => (
        <Stack key={justify} gap={1}>
          <Text tone="muted" size="small">
            {justify}
          </Text>
          <Inline justify={justify}>
            <Badge>One</Badge>
            <Badge variant="secondary">Two</Badge>
            <Badge variant="outline">Three</Badge>
          </Inline>
        </Stack>
      ))}
    </Stack>
  )
}
