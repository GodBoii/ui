import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { ConnectionHandle } from './index.js'

function Example(): ReactElement {
  const [active, setActive] = useState(false)
  return (
    <ConnectionHandle
      label="Connect output"
      active={active}
      onClick={() => {
        setActive(!active)
      }}
    />
  )
}

const meta = {
  title: 'Components/ConnectionHandle',
  component: Example,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Choose an endpoint for a connection.' } } },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
