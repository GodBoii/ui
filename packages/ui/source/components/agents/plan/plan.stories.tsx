import type { Meta, StoryObj } from '@storybook/react-vite'

import { Steps } from '../steps/steps.js'

import { Plan } from './plan.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'What an assistant intends to do: a title, how far it has got, and the steps, which people can fold away.',
      },
    },
  },
  title: 'Components/Agents/Plan',
  component: Plan,
  tags: ['autodocs'],
  args: {
    completed: 2,
    description: 'Three small changes, then the tests.',
    title: 'Fix the header',
    total: 4,
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(30rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Plan>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The plan with its count and bar, and the steps inside. Press the title to fold it.',
      },
    },
  },
  render: (args) => (
    <Plan {...args}>
      <Steps aria-label="Fix the header">
        <Steps.Step status="complete" title="Find the header component" />
        <Steps.Step status="complete" title="Change its height token" />
        <Steps.Step status="running" title="Update the story" />
        <Steps.Step title="Run the tests" />
      </Steps>
    </Plan>
  ),
}

export const Folded: StoryCase = {
  args: { defaultOpen: false },
  parameters: {
    docs: {
      description: {
        story: 'It can start folded, for a plan that is already done.',
      },
    },
  },
  render: (args) => (
    <Plan {...args}>
      <Steps aria-label="Fix the header">
        <Steps.Step status="complete" title="Find the header component" />
      </Steps>
    </Plan>
  ),
}
