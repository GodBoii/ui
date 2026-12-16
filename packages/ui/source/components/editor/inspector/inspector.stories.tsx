import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement } from 'react'

import { NumberField } from '../../fields/number-field/index.js'

import { Inspector } from './index.js'

function Example(): ReactElement {
  return (
    <Inspector.Root aria-label="Properties">
      <Inspector.Section title="Geometry">
        <NumberField label="Width" defaultValue={240} min={1} />
        <NumberField label="Height" defaultValue={120} min={1} />
      </Inspector.Section>
    </Inspector.Root>
  )
}

const meta = {
  title: 'Components/Inspector',
  component: Example,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Group editable properties of the current selection.' } },
  },
} satisfies Meta<typeof Example>
export default meta

export const Default: StoryObj<typeof meta> = {}
