import { Card, ContextMenu } from '@dotm4x/ui'

export default function Default() {
  return (
    <ContextMenu>
      <ContextMenu.Trigger>
        <Card style={{ width: '18rem', cursor: 'context-menu', textAlign: 'center' }}>
          <Card.Content>Right-click here</Card.Content>
        </Card>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Copy</ContextMenu.Item>
        <ContextMenu.Item>Paste</ContextMenu.Item>
        <ContextMenu.Item>Delete</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  )
}
