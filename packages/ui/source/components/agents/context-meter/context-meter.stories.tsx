import type { Meta, StoryObj } from '@storybook/react-vite'

import { ContextMeter } from './context-meter.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'How much of the memory of a model a conversation has taken, and, if you want, what takes the room.',
      },
    },
  },
  title: 'Components/Agents/Context Meter',
  component: ContextMeter,
  tags: ['autodocs'],
  argTypes: {
    used: { control: 'number', description: 'How many tokens the conversation takes now.' },
    max: { control: 'number', description: 'How many tokens the model can hold.' },
    warnAt: { control: 'number', description: 'From which share the bar turns to danger.' },
  },
  args: { max: 200_000, used: 62_400 },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(20rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ContextMeter>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The share used and the tokens, with room to spare.',
      },
    },
  },
}

export const Breakdown: StoryCase = {
  args: {
    breakdown: [
      { label: 'Messages', value: 41_200 },
      { label: 'Tools', value: 12_700 },
      { label: 'Files', value: 8_500 },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: 'List what takes the room under the bar.',
      },
    },
  },
}

export const Full: StoryCase = {
  args: { used: 191_000 },
  parameters: {
    docs: {
      description: {
        story: 'Near the limit the bar turns to the color of danger.',
      },
    },
  },
}
