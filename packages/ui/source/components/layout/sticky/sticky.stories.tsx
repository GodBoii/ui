import type { Meta, StoryObj } from '@storybook/react-vite'

import { Sticky } from './sticky.js'

const meta = {
  title: 'Components/Layout/Sticky',
  component: Sticky,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { offset: 2, style: { background: 'white' }, children: 'Holds at the top' },
} satisfies Meta<typeof Sticky>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  render: (args) => (
    <div style={{ blockSize: 120, overflow: 'auto' }}>
      <Sticky {...args} />
      <div style={{ blockSize: 400 }}>A long page</div>
    </div>
  ),
}
