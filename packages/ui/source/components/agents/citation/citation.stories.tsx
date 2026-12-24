import type { Meta, StoryObj } from '@storybook/react-vite'

import { Citation } from './citation.js'

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A mark inside a sentence that points to the source of what it says, with a card that opens on hover or focus.',
      },
    },
  },
  title: 'Components/Agents/Citation',
  component: Citation,
  tags: ['autodocs'],
  args: {
    description: 'Revenue grew 12% over the year, driven by the new plans.',
    href: 'https://www.example.com/annual-report',
    index: 1,
    title: 'Annual report',
  },
} satisfies Meta<typeof Citation>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Hover or focus the mark to see the page it points to.',
      },
    },
  },
  render: (args) => (
    <p style={{ maxInlineSize: '28rem', lineHeight: 1.6 }}>
      The company grew twelve percent last year <Citation {...args} /> and plans to open two new
      offices{' '}
      <Citation
        {...args}
        description="Offices in Lisbon and Montevideo."
        index={2}
        title="Press release"
      />
      .
    </p>
  ),
}
