import type { Meta, StoryObj } from '@storybook/react-vite'

import { Inline } from '../../layout/inline/index.js'
import { Avatar } from '../avatar/index.js'

import { Quote } from './index.js'

const meta = {
  title: 'Components/Content/Quote',
  component: Quote,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A quotation with an optional attribution, for testimonials and editorial content.',
      },
    },
  },
  decorators: [(story) => <div style={{ inlineSize: 'min(34rem, 90vw)' }}>{story()}</div>],
} satisfies Meta<typeof Quote>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Testimonial: StoryCase = {
  name: 'Default',
  parameters: {
    docs: { description: { story: 'A customer testimonial with a composed author attribution.' } },
  },
  render: () => (
    <Quote variant="surface">
      <Quote.Text>
        The interface feels considered at every step. Our team shipped the new workspace in days.
      </Quote.Text>
      <Quote.Attribution>
        <Avatar size="small" aria-label="Maya Chen">
          <Avatar.Fallback>MC</Avatar.Fallback>
        </Avatar>
        <Inline gap={2}>
          <Quote.Author>Maya Chen</Quote.Author>
          <Quote.Detail>Design lead, Northstar</Quote.Detail>
        </Inline>
      </Quote.Attribution>
    </Quote>
  ),
}

export const Editorial: StoryCase = {
  parameters: {
    docs: { description: { story: 'An editorial passage attributed to its published source.' } },
  },
  render: () => (
    <Quote variant="featured">
      <Quote.Text cite="https://example.com/designing-for-clarity">
        Good design is as little design as possible.
      </Quote.Text>
      <Quote.Attribution>
        <Quote.Author>Dieter Rams</Quote.Author>
        <Quote.Source>Weniger, aber besser</Quote.Source>
      </Quote.Attribution>
    </Quote>
  ),
}

export const Plain: StoryCase = {
  parameters: {
    docs: { description: { story: 'A simple quote without a surface or attribution.' } },
  },
  render: () => (
    <Quote>
      <Quote.Text>Clarity is a feature.</Quote.Text>
    </Quote>
  ),
}
