import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Approval, type ApprovalState } from './approval.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Asks people to allow something before an assistant does it, and keeps the answer in the conversation.',
      },
    },
  },
  title: 'Components/Agents/Approval',
  component: Approval,
  tags: ['autodocs'],
  argTypes: {
    state: {
      control: 'inline-radio',
      description: 'What was decided.',
      options: ['pending', 'approved', 'denied'],
    },
  },
  args: {
    description: 'It deletes the build folder and cannot be undone.',
    title: 'Run `rm -rf build`?',
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(30rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Approval>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Press a button: the answer replaces the buttons.',
      },
    },
  },
  render: (args) => {
    const [state, setState] = useState<ApprovalState>('pending')

    return (
      <Approval
        {...args}
        state={state}
        onApprove={() => {
          setState('approved')
        }}
        onDeny={() => {
          setState('denied')
        }}
      />
    )
  },
}

export const Decided: StoryCase = {
  args: { state: 'approved' },
  parameters: {
    docs: {
      description: {
        story: 'Once decided, the request stays as a record and has no buttons.',
      },
    },
  },
}

export const WithDetail: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Show what will happen between the question and the buttons.',
      },
    },
  },
  render: (args) => (
    <Approval {...args}>
      <code style={{ display: 'block', padding: 8, background: 'var(--m4x-color-surface-sunken)' }}>
        rm -rf build
      </code>
    </Approval>
  ),
}
