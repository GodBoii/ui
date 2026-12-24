import type { Meta, StoryObj } from '@storybook/react-vite'

import { Stack } from './stack.js'

const meta = {
  title: 'Components/Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: [<div key="a">One</div>, <div key="b">Two</div>, <div key="c">Three</div>] },
} satisfies Meta<typeof Stack>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
