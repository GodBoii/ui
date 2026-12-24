import type { Meta, StoryObj } from '@storybook/react-vite'

import { Steps } from './steps.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The steps of a task in order, joined by a line, each with its own status. A step with detail can be opened.',
      },
    },
  },
  title: 'Components/Agents/Steps',
  component: Steps,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(28rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Steps>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A task that is half done. Steps with detail have a button; the others are plain.',
      },
    },
  },
  render: (args) => (
    <Steps {...args} aria-label="Task">
      <Steps.Step meta="0.4s" status="complete" title="Read the component" />
      <Steps.Step status="running" title="Write the test">
        Starting with the empty case, then the case with two items.
      </Steps.Step>
      <Steps.Step title="Run the suite" />
      <Steps.Step status="cancelled" title="Update the docs" />
    </Steps>
  ),
}
