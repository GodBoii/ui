import type { Meta, StoryObj } from '@storybook/react-vite'

import { PinPad } from './pin-pad.js'

const meta = {
  title: 'Components/Fields/PinPad',
  component: PinPad,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Enters a PIN or code with a large numeric keypad and a row of slots, for touch and keyboard use.',
      },
    },
  },
  args: {
    label: 'Enter PIN',
    length: 4,
    mask: true,
    disabled: false,
  },
  argTypes: {
    length: {
      control: { type: 'number', min: 1, max: 8 },
      description: 'Number of digits in the code.',
    },
    mask: {
      control: 'boolean',
      description: 'Hides the digits in the slots with dots.',
    },
    onValueChange: { control: false },
    onComplete: { control: false },
  },
} satisfies Meta<typeof PinPad>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'An empty four-digit PIN pad that fills its slots as keys are pressed.',
      },
    },
  },
}

export const Unmasked: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Shows the entered digits in the slots instead of masking them with dots.',
      },
    },
  },
  args: {
    mask: false,
    defaultValue: '12',
  },
}

export const Length: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A six-digit code pad with one slot for each digit.',
      },
    },
  },
  args: {
    label: 'Enter 6-digit code',
    length: 6,
  },
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A pad that cannot be used and shows its entered code as unavailable.',
      },
    },
  },
  args: {
    disabled: true,
    defaultValue: '12',
  },
}
