import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement } from 'react'

import { Connection } from './index.js'

function Example(): ReactElement {
  return (
    <div style={{ position: 'relative', width: 220, height: 100 }}>
      <Connection from={{ x: 10, y: 10 }} to={{ x: 210, y: 90 }} route="step" />
    </div>
  )
}

const meta = {
  title: 'Components/Connection',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Draw a path between two local points.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
