import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement } from 'react'

import { SnapGuides } from './index.js'

function Example(): ReactElement {
  return (
    <div style={{ position: 'relative', width: 220, height: 120 }}>
      <SnapGuides x={[60, 160]} y={[60]} />
    </div>
  )
}

const meta = {
  title: 'Components/SnapGuides',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Show horizontal and vertical alignment guides.' } },
  },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
