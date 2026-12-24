import type { Meta, StoryObj } from '@storybook/react-vite'

import { Trace } from './trace.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'One entry of what an agent does: a status, a title, and a detail that opens. It is the base that the other agent components fill with their own content.',
      },
    },
  },
  title: 'Components/Agents/Trace',
  component: Trace,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      description:
        'Where the work is. It sets the icon, the color, and the name for assistive technology.',
      options: ['pending', 'running', 'waiting', 'complete', 'error', 'cancelled'],
    },
    expandable: {
      control: 'boolean',
      description: 'Whether there is something to open.',
    },
  },
  args: { status: 'complete' },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(28rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Trace>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'A row with its status, a title, and a note at the end. Press it to open the detail.',
      },
    },
  },
  render: (args) => (
    <Trace {...args}>
      <Trace.Trigger meta="1.2s">Read src/header.tsx</Trace.Trigger>
      <Trace.Content>The file has 84 lines and exports one component.</Trace.Content>
    </Trace>
  ),
}

export const Statuses: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'The six statuses. Each has its own icon and name, so they never depend on color alone.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {(['pending', 'running', 'waiting', 'complete', 'error', 'cancelled'] as const).map(
        (status) => (
          <Trace.Status key={status} showLabel status={status} />
        ),
      )}
    </div>
  ),
}

export const Chain: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: '`Trace.List` joins the entries with a line that runs from one status to the next.',
      },
    },
  },
  render: () => (
    <Trace.List aria-label="Run">
      <Trace status="complete">
        <Trace.Trigger meta="0.4s">Read the file</Trace.Trigger>
        <Trace.Content>84 lines</Trace.Content>
      </Trace>
      <Trace status="running">
        <Trace.Trigger>Write the test</Trace.Trigger>
        <Trace.Content>Covering the empty case first.</Trace.Content>
      </Trace>
      <Trace expandable={false}>
        <Trace.Trigger>Run the suite</Trace.Trigger>
      </Trace>
    </Trace.List>
  ),
}
