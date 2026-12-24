import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Countdown, type CountdownProps } from './countdown.js'

const meta = {
  title: 'Components/Feedback/Countdown',
  component: Countdown,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Shows the time remaining until a target moment, ticking each second and stopping at zero.',
      },
    },
  },
  args: {
    label: 'Offer ends in',
    showDays: false,
    size: 'medium',
    to: 0,
  },
  argTypes: {
    label: { control: 'text' },
    showDays: { control: 'boolean' },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    to: { control: false },
  },
} satisfies Meta<typeof Countdown>

export default meta

type StoryCase = StoryObj<typeof meta>

interface LiveCountdownProps extends Omit<CountdownProps, 'to'> {
  seconds: number
}

function LiveCountdown({ seconds, ...props }: LiveCountdownProps) {
  const [to] = useState(() => Date.now() + seconds * 1000)

  return <Countdown {...props} to={to} />
}

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'Counts down each second toward a target five minutes away.' },
    },
  },
  render: (args) => (
    <LiveCountdown seconds={300} label={args.label} showDays={args.showDays} size={args.size} />
  ),
}

export const Sizes: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'The three sizes, each counting down the same moment.' },
    },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)' }}>
      <LiveCountdown seconds={120} label="Small" showDays={args.showDays} size="small" />
      <LiveCountdown seconds={120} label="Medium" showDays={args.showDays} size="medium" />
      <LiveCountdown seconds={120} label="Large" showDays={args.showDays} size="large" />
    </div>
  ),
}

export const WithDays: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows a days unit for a deadline more than a day away.',
      },
    },
  },
  args: { label: 'Launch in', showDays: true },
  render: (args) => (
    <LiveCountdown
      seconds={2 * 86_400 + 3 * 3_600 + 4 * 60 + 5}
      label={args.label}
      showDays={args.showDays}
      size={args.size}
    />
  ),
}

export const Completed: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'Renders zero and stops for a target in the past.' },
    },
  },
  args: { label: 'Offer ended' },
  render: (args) => (
    <Countdown to={0} label={args.label} showDays={args.showDays} size={args.size} />
  ),
}

export const Label: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows the optional visible label that also names the countdown.',
      },
    },
  },
  args: { label: 'Resend code in' },
  render: (args) => (
    <LiveCountdown seconds={90} label={args.label} showDays={args.showDays} size={args.size} />
  ),
}
