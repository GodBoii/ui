import { Callout, Paragraph, Stack } from '@dotm4x/ui'
import { CircleX, Info } from '@dotm4x/ui/icons'

export default function Roles() {
  return (
    <Stack gap={3}>
      <Callout role="status">
        <Callout.Icon>
          <Info />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Title>Status</Callout.Title>
          <Paragraph>Announced politely when it appears.</Paragraph>
        </Callout.Content>
      </Callout>
      <Callout role="alert" variant="danger">
        <Callout.Icon>
          <CircleX />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Title>Alert</Callout.Title>
          <Paragraph>Announced at once. Keep it for urgent messages.</Paragraph>
        </Callout.Content>
      </Callout>
    </Stack>
  )
}
