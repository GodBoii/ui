import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement } from 'react'

import { DropIndicator } from './index.js'

function Example(): ReactElement {
  return (
    <div style={{ position: 'relative', padding: 'var(--m4x-spacing-3)' }}>
      Insert above
      <DropIndicator />
    </div>
  )
}

const meta = {
  title: 'Components/DropIndicator',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Mark the edge where an item will land.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
