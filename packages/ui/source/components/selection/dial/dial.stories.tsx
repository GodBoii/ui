import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Dial, type DialProps } from './dial.js'

const meta = {
  title: 'Components/Selection/Dial',
  component: Dial,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Chooses a number in a range by turning a knob around a circular track. The value is shown as text and follows the keyboard as well as a drag.',
      },
    },
  },
  args: {
    label: 'Volume',
    defaultValue: 40,
    showValue: true,
    size: 'medium',
    disabled: false,
    readOnly: false,
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['small', 'medium', 'large'],
      description: 'The diameter of the dial.',
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents interaction while keeping the current value visible.',
    },
    readOnly: {
      control: 'boolean',
      description: 'Keeps the current value visible and in forms without allowing changes.',
    },
    showValue: {
      control: 'boolean',
      description: 'Shows the formatted value beside the label.',
    },
    value: { control: false },
    onValueChange: { control: false },
    onValueCommitted: { control: false },
    format: { control: false },
    formatValue: { control: false },
  },
  decorators: [
    (StoryCase) => (
      <div style={{ inlineSize: 'min(20rem, 100%)' }}>
        <StoryCase />
      </div>
    ),
  ],
} satisfies Meta<DialProps>

export default meta

type StoryCase = StoryObj<DialProps>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The default dial with its label and current value.',
      },
    },
  },
}

export const Sizes: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Dials come in small, medium, and large sizes.',
      },
    },
  },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gap: 'var(--m4x-spacing-4)',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      }}
    >
      <Dial {...args} label="Small" size="small" />
      <Dial {...args} label="Medium" size="medium" />
      <Dial {...args} label="Large" size="large" />
    </div>
  ),
}

export const Controlled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Pass `value` and `onValueChange` to keep the chosen value in your component.',
      },
    },
  },
  render: () => <ControlledDial />,
}

function ControlledDial() {
  const [value, setValue] = useState(1)

  return (
    <Dial
      label="Playback speed"
      min={0.5}
      max={2}
      step={0.25}
      value={value}
      onValueChange={(nextValue) => {
        setValue(nextValue)
      }}
      formatValue={(currentValue) => `${String(currentValue)}x`}
      showValue
    />
  )
}

export const CustomRange: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Dials support a custom minimum, maximum, and step interval.',
      },
    },
  },
  args: {
    label: 'Temperature',
    min: 10,
    max: 30,
    step: 2,
    defaultValue: 18,
    showValue: true,
    description: 'Choose a value in two-degree increments.',
  },
}

export const Formatted: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: '`format` formats the value with `Intl.NumberFormat`.',
      },
    },
  },
  args: {
    label: 'Opacity',
    min: 0,
    max: 1,
    step: 0.05,
    defaultValue: 0.5,
    format: { style: 'percent' },
    showValue: true,
  },
}

export const ReadOnly: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A read-only dial shows its value and cannot be changed.',
      },
    },
  },
  args: {
    label: 'Fixed playback speed',
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    readOnly: true,
    showValue: true,
  },
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A disabled dial keeps its value visible and does not respond to input.',
      },
    },
  },
  args: {
    label: 'Managed volume',
    defaultValue: 60,
    disabled: true,
    showValue: true,
  },
}
