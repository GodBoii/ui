import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement } from 'react'

import { SelectionBox } from './index.js'

function Example(): ReactElement {
  return (
    <div style={{ position: 'relative', width: 200, height: 100 }}>
      <SelectionBox bounds={{ x: 25, y: 20, width: 150, height: 60 }} />
    </div>
  )
}

const meta = {
  title: 'Components/SelectionBox',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Outline a rectangle in local coordinates.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
