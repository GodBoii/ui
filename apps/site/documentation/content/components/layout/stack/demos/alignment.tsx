import { Badge, Inline, Stack, Text } from '@dotm4x/ui'

const aligns = ['start', 'center', 'end', 'stretch'] as const

export default function Alignment() {
  return (
    <Inline gap={6} align="start">
      {aligns.map((align) => (
        <Stack key={align} gap={2} align={align} style={{ inlineSize: '7rem' }}>
          <Text tone="muted" size="small">
            {align}
          </Text>
          <Badge>Short</Badge>
          <Badge variant="secondary">A longer one</Badge>
        </Stack>
      ))}
    </Inline>
  )
}
