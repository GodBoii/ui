import { Badge, Inline, Stack, Text } from '@dotm4x/ui'

const tags = ['Design', 'Tokens', 'Themes', 'Motion', 'Icons', 'Forms', 'Agents']

export default function Wrap() {
  return (
    <Stack gap={4} style={{ inlineSize: '16rem' }}>
      <Stack gap={1}>
        <Text tone="muted" size="small">
          Wraps to the next line
        </Text>
        <Inline gap={2}>
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </Inline>
      </Stack>
      <Stack gap={1}>
        <Text tone="muted" size="small">
          wrap=false stays on one line
        </Text>
        <Inline gap={2} wrap={false} style={{ overflow: 'hidden' }}>
          {tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </Inline>
      </Stack>
    </Stack>
  )
}
