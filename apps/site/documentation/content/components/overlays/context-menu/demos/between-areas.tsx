import { Card, ContextMenu } from '@dotm4x/ui'

export default function BetweenAreas() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
        gap: 'var(--m4x-spacing-4)',
        width: '36rem',
        maxWidth: '100%',
      }}
    >
      <ContextMenu.Areas>
        <ContextMenu>
          <ContextMenu.Trigger>
            <Card style={{ cursor: 'context-menu' }}>
              <Card.Header>
                <Card.Title>Design notes</Card.Title>
                <Card.Description>Right-click this note for actions.</Card.Description>
              </Card.Header>
              <Card.Content>Draft · Edited 2 minutes ago</Card.Content>
            </Card>
          </ContextMenu.Trigger>
          <ContextMenu.Content>
            <ContextMenu.Item>Rename</ContextMenu.Item>
            <ContextMenu.Item>Duplicate</ContextMenu.Item>
            <ContextMenu.Submenu>
              <ContextMenu.SubmenuTrigger>Move to</ContextMenu.SubmenuTrigger>
              <ContextMenu.Content>
                <ContextMenu.Item>Archive</ContextMenu.Item>
                <ContextMenu.Item>Trash</ContextMenu.Item>
              </ContextMenu.Content>
            </ContextMenu.Submenu>
            <ContextMenu.Separator />
            <ContextMenu.Item>Delete</ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu>
        <ContextMenu>
          <ContextMenu.Trigger>
            <Card style={{ cursor: 'context-menu' }}>
              <Card.Header>
                <Card.Title>Launch checklist</Card.Title>
                <Card.Description>Right-click this task for actions.</Card.Description>
              </Card.Header>
              <Card.Content>Ship the release notes before Friday.</Card.Content>
            </Card>
          </ContextMenu.Trigger>
          <ContextMenu.Content>
            <ContextMenu.Item>Mark complete</ContextMenu.Item>
            <ContextMenu.Item>Set priority</ContextMenu.Item>
            <ContextMenu.Item>Assign</ContextMenu.Item>
            <ContextMenu.Submenu>
              <ContextMenu.SubmenuTrigger>Add to</ContextMenu.SubmenuTrigger>
              <ContextMenu.Content>
                <ContextMenu.Item>Today</ContextMenu.Item>
                <ContextMenu.Item>This week</ContextMenu.Item>
                <ContextMenu.Item>Someday</ContextMenu.Item>
              </ContextMenu.Content>
            </ContextMenu.Submenu>
            <ContextMenu.Separator />
            <ContextMenu.Item>Delete</ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu>
      </ContextMenu.Areas>
    </div>
  )
}
