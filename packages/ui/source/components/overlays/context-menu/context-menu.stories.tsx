import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactNode, useState } from 'react'

import { Card } from '../../content/card/card.js'
import { Shortcut } from '../../content/shortcut/shortcut.js'

import { ContextMenu } from './context-menu.js'

const meta = {
  title: 'Components/Overlays/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ContextMenu>

export default meta

type StoryCase = StoryObj<typeof meta>

function TriggerCard({ children }: { children: ReactNode }) {
  return (
    <Card style={{ width: '18rem', cursor: 'context-menu', textAlign: 'center' }}>
      <Card.Content>{children}</Card.Content>
    </Card>
  )
}

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'The default context menu, which moves to the new pointer when right-clicked elsewhere.',
      },
    },
  },
  render: () => (
    <ContextMenu>
      <ContextMenu.Trigger>
        <TriggerCard>Right click here</TriggerCard>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Rename</ContextMenu.Item>
        <ContextMenu.Item>Duplicate</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item>Archive</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  ),
}

export const BetweenAreas: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Menus grouped in ContextMenu.Areas share one popup that travels between areas and swaps their options.',
      },
    },
  },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: 'var(--m4x-spacing-4)',
      }}
    >
      <ContextMenu.Areas>
        <ContextMenu>
          <ContextMenu.Trigger>
            <TriggerCard>Right-click the note</TriggerCard>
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
            <TriggerCard>Right-click the task</TriggerCard>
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
  ),
}

export const Groups: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Context menus support groups with labels and keyboard shortcuts.',
      },
    },
  },
  render: () => (
    <ContextMenu>
      <ContextMenu.Trigger>
        <TriggerCard>Right click a note</TriggerCard>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Group>
          <ContextMenu.GroupLabel>Note</ContextMenu.GroupLabel>
          <ContextMenu.Item>
            New note
            <Shortcut>Ctrl</Shortcut>
            <Shortcut>N</Shortcut>
          </ContextMenu.Item>
          <ContextMenu.Item>
            Duplicate
            <Shortcut>Ctrl</Shortcut>
            <Shortcut>D</Shortcut>
          </ContextMenu.Item>
        </ContextMenu.Group>
        <ContextMenu.Separator />
        <ContextMenu.Group>
          <ContextMenu.GroupLabel>Danger zone</ContextMenu.GroupLabel>
          <ContextMenu.Item disabled>Delete permanently</ContextMenu.Item>
        </ContextMenu.Group>
      </ContextMenu.Content>
    </ContextMenu>
  ),
}

export const CheckboxAndRadio: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Context menus support checkbox and radio items for options and settings.',
      },
    },
  },
  render: () => <CheckboxAndRadioExample />,
}

export const Submenu: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Context menus support nested submenus.',
      },
    },
  },
  render: () => (
    <ContextMenu>
      <ContextMenu.Trigger>
        <TriggerCard>Right click to export</TriggerCard>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Copy link</ContextMenu.Item>
        <ContextMenu.Submenu>
          <ContextMenu.SubmenuTrigger>Export as</ContextMenu.SubmenuTrigger>
          <ContextMenu.Content>
            <ContextMenu.Item>Markdown</ContextMenu.Item>
            <ContextMenu.Item>PDF</ContextMenu.Item>
            <ContextMenu.Item>HTML</ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Submenu>
      </ContextMenu.Content>
    </ContextMenu>
  ),
}

function CheckboxAndRadioExample() {
  const [showHidden, setShowHidden] = useState(false)
  const [sort, setSort] = useState('name')

  return (
    <ContextMenu>
      <ContextMenu.Trigger>
        <TriggerCard>Right click the list</TriggerCard>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Group>
          <ContextMenu.GroupLabel>View</ContextMenu.GroupLabel>
          <ContextMenu.CheckboxItem checked={showHidden} onCheckedChange={setShowHidden}>
            Show hidden files
          </ContextMenu.CheckboxItem>
        </ContextMenu.Group>
        <ContextMenu.Separator />
        <ContextMenu.Group>
          <ContextMenu.GroupLabel>Sort by</ContextMenu.GroupLabel>
          <ContextMenu.RadioGroup value={sort} onValueChange={setSort}>
            <ContextMenu.RadioItem value="name">Name</ContextMenu.RadioItem>
            <ContextMenu.RadioItem value="modified">Modified</ContextMenu.RadioItem>
            <ContextMenu.RadioItem value="size">Size</ContextMenu.RadioItem>
          </ContextMenu.RadioGroup>
        </ContextMenu.Group>
      </ContextMenu.Content>
    </ContextMenu>
  )
}
