import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement } from 'react'

import { Ruler } from './index.js'

function Example(): ReactElement {
  return <Ruler length={260} offset={30} interval={50} />
}

const meta = {
  title: 'Components/Ruler',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Read positions along one axis of a canvas.' } },
  },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
