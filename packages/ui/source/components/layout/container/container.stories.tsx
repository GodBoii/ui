import type { Meta, StoryObj } from '@storybook/react-vite'

import { Container } from './container.js'

const meta = {
  title: 'Components/Layout/Container',
  component: Container,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: 'Content centered and limited in width.', size: 'small' },
} satisfies Meta<typeof Container>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
