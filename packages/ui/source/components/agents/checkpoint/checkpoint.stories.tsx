import type { Meta, StoryObj } from '@storybook/react-vite'

import { Checkpoint } from './checkpoint.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A mark in a conversation that people can go back to: the state of the work at that moment.',
      },
    },
  },
  title: 'Components/Agents/Checkpoint',
  component: Checkpoint,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(32rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Checkpoint>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  args: { meta: '10:42', onRestore: () => undefined },
  parameters: {
    docs: {
      description: {
        story: 'The mark crosses the conversation, with a button to go back to it.',
      },
    },
  },
  render: (args) => <Checkpoint {...args}>Before the migration</Checkpoint>,
}

export const Plain: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Without a function to restore, it is only a mark.',
      },
    },
  },
}
