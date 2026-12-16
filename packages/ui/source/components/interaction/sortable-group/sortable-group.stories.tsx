import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { type SortableList } from '../../interaction/sortable-group/index.js'

import { SortableGroup } from './index.js'

function Example(): ReactElement {
  const [lists, setLists] = useState<SortableList[]>([
    { id: 'a', label: 'Drafts', items: ['Cover', 'Index'] },
    { id: 'b', label: 'Ready', items: [] },
  ])
  return <SortableGroup value={lists} onValueChange={setLists} />
}

const meta = {
  title: 'Components/SortableGroup',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Move items within and between lists.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
