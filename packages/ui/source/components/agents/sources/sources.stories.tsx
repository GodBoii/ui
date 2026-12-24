import type { Meta, StoryObj } from '@storybook/react-vite'

import { Sources } from './sources.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'The pages an answer is based on, folded under a line that counts them. Each links to its page.',
      },
    },
  },
  title: 'Components/Agents/Sources',
  component: Sources,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(30rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Sources>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Open the line to see the sources, each with its site and a line about it.',
      },
    },
  },
  render: (args) => (
    <Sources {...args}>
      <Sources.Item
        description="Components for every state of an interface."
        href="https://ui.dotm4x.com"
        title="dotm4x/ui"
      />
      <Sources.Item
        description="How focus and motion behave in every theme."
        href="https://ui.dotm4x.com/documentation/guidelines"
        title="Guidelines"
      />
      <Sources.Item href="https://example.com/report" title="Annual report" />
    </Sources>
  ),
}
