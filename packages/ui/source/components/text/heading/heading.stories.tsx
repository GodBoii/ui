import type { Meta, StoryObj } from '@storybook/react-vite'

import { Heading } from './heading.js'

const meta = {
  title: 'Components/Text/Heading',
  component: Heading,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: 'A heading' },
} satisfies Meta<typeof Heading>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
