import type { Meta, StoryObj } from '@storybook/react-vite'

import { ToolCall } from './tool-call.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A call that an assistant made to a tool: its name, where it is, how long it took, and, when opened, what it was called with and what it returned.',
      },
    },
  },
  title: 'Components/Agents/Tool Call',
  component: ToolCall,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      description: 'Where the call is.',
      options: ['pending', 'running', 'waiting', 'complete', 'error', 'cancelled'],
    },
    duration: { control: 'number', description: 'How long the call took, in seconds.' },
  },
  args: { name: 'search_web' },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(32rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ToolCall>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  args: {
    duration: 1.4,
    input: { query: 'dotm4x ui chat components', limit: 3 },
    output: { results: [{ title: 'dotm4x/ui', url: 'https://ui.dotm4x.com' }] },
    status: 'complete',
  },
  parameters: {
    docs: {
      description: {
        story: 'Open it to read what the tool was called with and what it returned, shown as JSON.',
      },
    },
  },
}

export const Running: StoryCase = {
  args: { input: { query: 'dotm4x' }, status: 'running' },
  parameters: {
    docs: {
      description: {
        story: 'While it runs there is no output yet, only the input.',
      },
    },
  },
}

export const Failed: StoryCase = {
  args: {
    error: 'The request timed out after 30 seconds.',
    input: { url: 'https://example.com/slow' },
    name: 'fetch_url',
    status: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'A call that failed opens by itself and shows why, in place of the output.',
      },
    },
  },
}
