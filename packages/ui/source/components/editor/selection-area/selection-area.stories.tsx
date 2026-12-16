import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { Button } from '../../actions/button/index.js'

import { SelectionArea } from './index.js'

function Example(): ReactElement {
  const [ids, setIds] = useState<string[]>([])
  const items = ['A', 'B'].map((id, i) => ({ id, x: 30 + i * 100, y: 50, width: 64, height: 40 }))
  return (
    <SelectionArea
      style={{ width: 240, height: 140 }}
      items={items}
      value={ids}
      onValueChange={setIds}
    >
      {items.map(({ id, x, y, width, height }) => (
        <Button
          key={id}
          aria-pressed={ids.includes(id)}
          variant={ids.includes(id) ? 'primary' : 'outline'}
          onClick={() => {
            setIds(ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])
          }}
          style={{ position: 'absolute', left: x, top: y, width, height }}
        >
          {id}
        </Button>
      ))}
    </SelectionArea>
  )
}

const meta = {
  title: 'Components/SelectionArea',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Select several items with one rectangle.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
