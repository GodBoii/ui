import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { Transform } from './index.js'

function Example(): ReactElement {
  const [box, setBox] = useState({ x: 60, y: 60, width: 120, height: 64, angle: 0 })
  return (
    <div style={{ position: 'relative', width: 240, height: 180 }}>
      <Transform.Root value={box} onValueChange={setBox} minimum={32}>
        <Transform.Content label="Move title">Title</Transform.Content>
        <Transform.ResizeHandle label="Resize title" direction="se" />
        <Transform.RotateHandle label="Rotate title" />
      </Transform.Root>
    </div>
  )
}

const meta = {
  title: 'Components/Transform',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Move, resize and rotate a frame.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
