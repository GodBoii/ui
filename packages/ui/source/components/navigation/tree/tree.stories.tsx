import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactNode, useState } from 'react'

import {
  Box,
  Camera,
  Circle,
  Code,
  Eye,
  EyeOff,
  FileText,
  Folder,
  Home,
  Lightbulb,
  Plane,
  Settings,
} from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'

import { moveTreeNode } from './helpers/tree.js'
import { Tree } from './tree.js'
import type { TreeNode } from './types.js'

const items: TreeNode[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
    icon: <Home aria-hidden="true" />,
  },
  {
    id: 'components',
    label: 'Components',
    icon: <Box aria-hidden="true" />,
    children: [
      { id: 'button', label: 'Button', href: '#button' },
      { id: 'dialog', label: 'Dialog', href: '#dialog' },
      {
        id: 'data',
        label: 'Data',
        children: [
          { id: 'table', label: 'Table', href: '#table' },
          { id: 'data-table', label: 'DataTable', href: '#data-table' },
        ],
      },
    ],
  },
  {
    id: 'patterns',
    label: 'Patterns',
    icon: <Code aria-hidden="true" />,
    children: [
      { id: 'loading', label: 'Loading', href: '#loading' },
      { id: 'selection', label: 'Selection', href: '#selection' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    href: '#settings',
    icon: <Settings aria-hidden="true" />,
  },
]

const meta = {
  title: 'Components/Navigation/Tree',
  component: Tree,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (StoryCase) => (
      <div style={{ width: 320 }}>
        <StoryCase />
      </div>
    ),
  ],
  args: {
    'aria-label': 'Documentation',
    items,
  },
} satisfies Meta<typeof Tree>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the default example of the tree.' } } },
}

export const Active: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the active example of the tree.' } } },
  args: {
    activeId: 'button',
  },
}

export const Expanded: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the expanded example of the tree.' } } },
  args: {
    defaultExpandedIds: ['components', 'data'],
  },
}

export const Links: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Leaves with href render as native links, preserving open-in-new-tab and middle click.',
      },
    },
  },
  args: {
    activeId: 'dialog',
  },
}

export const Deep: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the deep example of the tree.' } } },
  render: () => (
    <Tree
      aria-label="Project files"
      defaultExpandedIds={['src', 'components', 'data']}
      items={[
        {
          id: 'src',
          label: 'src',
          icon: <Folder aria-hidden="true" />,
          children: [
            {
              id: 'components',
              label: 'components',
              icon: <Folder aria-hidden="true" />,
              children: [
                {
                  id: 'data',
                  label: 'data',
                  icon: <Folder aria-hidden="true" />,
                  children: [
                    {
                      id: 'table',
                      label: 'table.tsx',
                      href: '#table',
                      icon: <FileText aria-hidden="true" />,
                    },
                    {
                      id: 'data-table',
                      label: 'data-table.tsx',
                      href: '#data-table',
                      icon: <FileText aria-hidden="true" />,
                    },
                  ],
                },
                {
                  id: 'button',
                  label: 'button.tsx',
                  href: '#button',
                  icon: <FileText aria-hidden="true" />,
                },
              ],
            },
          ],
        },
        {
          id: 'package',
          label: 'package.json',
          href: '#package',
          icon: <FileText aria-hidden="true" />,
        },
      ]}
    />
  ),
}

export const Lines: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows connector lines between branches and children.' } },
  },
  render: () => (
    <Tree
      aria-label="Scene"
      defaultExpandedIds={['root']}
      items={[
        {
          id: 'root',
          label: 'Root',
          children: [
            { id: 'camera', label: 'Camera' },
            { id: 'light', label: 'Light' },
            { id: 'box', label: 'Box' },
            { id: 'plane', label: 'Plane' },
          ],
        },
      ]}
      showLines
    />
  ),
}

const outlinerIcons: { [key: string]: ReactNode } = {
  camera: <Camera aria-hidden="true" />,
  light: <Lightbulb aria-hidden="true" />,
  box: <Box aria-hidden="true" />,
  plane: <Plane aria-hidden="true" />,
}

const outlinerInitialItems: TreeNode[] = [
  {
    id: 'root',
    label: 'Root',
    icon: <Circle aria-hidden="true" />,
    children: [
      { id: 'camera', label: 'Camera', icon: outlinerIcons.camera },
      { id: 'light', label: 'Light', icon: outlinerIcons.light },
      { id: 'box', label: 'Box', icon: outlinerIcons.box },
      { id: 'plane', label: 'Plane', icon: outlinerIcons.plane },
    ],
  },
]

function OutlinerExample() {
  const [items, setItems] = useState(outlinerInitialItems)
  const [selected, setSelected] = useState<string[]>(['camera'])
  const [hidden, setHidden] = useState<{ [key: string]: boolean }>({})

  function withActions(nodes: TreeNode[]): TreeNode[] {
    return nodes.map((node) => {
      if (node.children) {
        return { ...node, children: withActions(node.children) }
      }

      const isHidden = hidden[node.id] ?? false
      const label = typeof node.label === 'string' ? node.label : node.id

      return {
        ...node,
        actions: (
          <Button
            aria-label={isHidden ? `Show ${label}` : `Hide ${label}`}
            aria-pressed={isHidden}
            data-icon-hover=""
            size="icon-small"
            variant="ghost"
            onClick={() => {
              setHidden((current) => ({ ...current, [node.id]: !isHidden }))
            }}
          >
            {isHidden ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </Button>
        ),
      }
    })
  }

  return (
    <Tree
      aria-label="Scene objects"
      defaultExpandedIds={['root']}
      items={withActions(items)}
      selectedIds={selected}
      selectionMode="multiple"
      showLines
      onMove={(move) => {
        setItems((current) => moveTreeNode(current, move))
      }}
      onSelectionChange={setSelected}
    />
  )
}

export const Outliner: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Combines row actions, multiple selection, connector lines, and moving nodes.',
      },
    },
  },
  render: () => <OutlinerExample />,
}
