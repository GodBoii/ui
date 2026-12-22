import { Card, ContextMenu } from '@dotm4x/ui'

export default function Groups() {
  return (
    <ContextMenu>
      <ContextMenu.Trigger>
        <Card style={{ width: '18rem', cursor: 'context-menu', textAlign: 'center' }}>
          <Card.Content>Right-click the file</Card.Content>
        </Card>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Group>
          <ContextMenu.GroupLabel>report.pdf</ContextMenu.GroupLabel>
          <ContextMenu.Item>Open</ContextMenu.Item>
          <ContextMenu.Item>Rename</ContextMenu.Item>
        </ContextMenu.Group>
        <ContextMenu.Separator />
        <ContextMenu.Item>Delete</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  )
}
