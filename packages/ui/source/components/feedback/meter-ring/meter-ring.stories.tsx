import type { Meta, StoryObj } from '@storybook/react-vite'

import { MeterRing } from './meter-ring.js'

const meta = {
  title: 'Components/Feedback/MeterRing',
  component: MeterRing,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A ring that shows how much of a known range an amount takes. For a task that moves towards its end, use `Progress`.',
      },
    },
  },
  args: { label: 'Storage used', showValue: true, value: 62 },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    variant: { control: 'inline-radio', options: ['primary', 'success', 'danger'] },
  },
} satisfies Meta<typeof MeterRing>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the default medium ring with its label and value.' } },
  },
}

export const Sizes: StoryCase = {
  parameters: {
    docs: { description: { story: 'The three sizes, with a larger diameter and stroke.' } },
  },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--m4x-spacing-6)' }}>
      <MeterRing {...args} label="Small" size="small" value={35} />
      <MeterRing {...args} label="Medium" size="medium" value={62} />
      <MeterRing {...args} label="Large" size="large" value={86} />
    </div>
  ),
}

export const Variants: StoryCase = {
  parameters: {
    docs: { description: { story: 'Choose the color by what the amount means.' } },
  },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--m4x-spacing-6)' }}>
      <MeterRing {...args} label="Load" value={42} variant="primary" />
      <MeterRing {...args} label="Battery" value={86} variant="success" />
      <MeterRing {...args} label="Disk" value={94} variant="danger" />
    </div>
  ),
}

export const Ranges: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows custom minimum and maximum values with the ring.' } },
  },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--m4x-spacing-6)' }}>
      <MeterRing {...args} label="Steps" max={4} value={3} />
      <MeterRing {...args} label="Balance" max={80} min={-20} value={35} />
    </div>
  ),
}

export const Labels: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows the ring with both or either of its visible label and value.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--m4x-spacing-6)' }}>
      <MeterRing label="Storage" showValue value={62} />
      <MeterRing label="Storage" value={62} />
      <MeterRing aria-label="Storage" showValue value={62} />
    </div>
  ),
}

export const Format: StoryCase = {
  parameters: {
    docs: {
      description: { story: '`format` takes the options of `Intl.NumberFormat`.' },
    },
  },
  args: { format: { style: 'unit', unit: 'gigabyte' }, max: 128, value: 48 },
}
