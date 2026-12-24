import type { Meta, StoryObj } from '@storybook/react-vite'

import { RunStatus } from './run-status.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Where a run of an agent is: an icon, what it is doing now, how long it has taken, and a stop button while it goes on.',
      },
    },
  },
  title: 'Components/Agents/Run Status',
  component: RunStatus,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      description: 'Where the run is.',
      options: ['pending', 'running', 'waiting', 'complete', 'error', 'cancelled'],
    },
    elapsed: { control: 'number', description: 'How long the run has taken, in seconds.' },
  },
  args: { status: 'running' },
} satisfies Meta<typeof RunStatus>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  args: { elapsed: 12.4, onStop: () => undefined },
  parameters: {
    docs: {
      description: {
        story: 'A run that goes on: its status, its time, and a button to stop it.',
      },
    },
  },
}

export const Doing: StoryCase = {
  args: { elapsed: 5 },
  parameters: {
    docs: {
      description: {
        story: 'Say what it is doing in place of the name of the status.',
      },
    },
  },
  render: (args) => <RunStatus {...args}>Searching the web</RunStatus>,
}

export const Ended: StoryCase = {
  args: { elapsed: 83, status: 'complete' },
  parameters: {
    docs: {
      description: {
        story: 'When it ends, the stop button goes away and the time stays.',
      },
    },
  },
}
