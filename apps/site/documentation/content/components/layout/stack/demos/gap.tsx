import { Badge, Inline, Stack, Text } from '@dotm4x/ui'

const gaps = [1, 4, 8] as const

export default function Gap() {
  return (
    <Inline gap={8} align="start">
      {gaps.map((gap) => (
        <Stack key={gap} gap={gap} align="start">
          <Text tone="muted" size="small">
            gap {gap}
          </Text>
          <Badge>One</Badge>
          <Badge variant="secondary">Two</Badge>
          <Badge variant="outline">Three</Badge>
        </Stack>
      ))}
    </Inline>
  )
}
