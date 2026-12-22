import { Card, ContextMenu } from '@dotm4x/ui'

export default function Submenu() {
  return (
    <ContextMenu>
      <ContextMenu.Trigger>
        <Card style={{ width: '18rem', cursor: 'context-menu', textAlign: 'center' }}>
          <Card.Content>Right-click here</Card.Content>
        </Card>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Open</ContextMenu.Item>
        <ContextMenu.Submenu>
          <ContextMenu.SubmenuTrigger>Share</ContextMenu.SubmenuTrigger>
          <ContextMenu.Content>
            <ContextMenu.Item>Copy link</ContextMenu.Item>
            <ContextMenu.Item>Send by email</ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Submenu>
      </ContextMenu.Content>
    </ContextMenu>
  )
}
