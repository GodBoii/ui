import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { type SortableNode } from '../../interaction/sortable-tree/index.js'

import { SortableTree } from './index.js'

function Example(): ReactElement {
  const [nodes, setNodes] = useState<SortableNode[]>([
    { id: 'story', label: 'Story', children: [{ id: 'title', label: 'Title' }] },
    { id: 'photo', label: 'Photo' },
  ])
  return <SortableTree label="Document" value={nodes} onValueChange={setNodes} />
}

const meta = {
  title: 'Components/SortableTree',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Move a branch together with its descendants.' } },
  },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
