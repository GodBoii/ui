import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { SortableGrid } from './index.js'

function Example(): ReactElement {
  const [items, setItems] = useState(['Cover', 'Summary', 'Gallery', 'Credits'])
  return <SortableGrid label="Sections" value={items} onValueChange={setItems} />
}

const meta = {
  title: 'Components/SortableGrid',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Reorder tiles in a grid.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
