import type { Meta, StoryObj } from '@storybook/react-vite'

import { SwipeButton } from './swipe-button.js'

const meta = {
  title: 'Components/Actions/SwipeButton',
  component: SwipeButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    children: 'Slide to pay',
    variant: 'primary',
    size: 'medium',
    disabled: false,
    loading: false,
    tone: 'normal',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
      description: 'The visual style of the swipe button.',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the swipe button.',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the swipe button is non-interactive.',
    },
    loading: {
      control: 'boolean',
      description: 'Whether the confirmed action is in progress.',
    },
    tone: {
      control: 'select',
      options: ['normal', 'danger', 'success'],
      description:
        'The color the handle turns to when confirmed: normal keeps the handle color, danger and success use status colors.',
    },
    onConfirm: { action: 'confirmed' },
  },
} satisfies Meta<typeof SwipeButton>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Drag the handle past the threshold, or click it or press Enter, to confirm. The handle expands with the confirmed color and a check, then returns.',
      },
    },
  },
}

export const Tones: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'The confirmed handle keeps its handle color by default: white in light mode and black in dark mode. Use a status tone for danger or success.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <SwipeButton tone="normal">Slide to pay</SwipeButton>
      <SwipeButton tone="danger">Slide to delete</SwipeButton>
      <SwipeButton tone="success">Slide to validate</SwipeButton>
    </div>
  ),
}

export const Variants: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Swipe buttons use the same visual variants as a button.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <SwipeButton variant="primary">Primary</SwipeButton>
      <SwipeButton variant="secondary">Secondary</SwipeButton>
      <SwipeButton variant="outline">Outline</SwipeButton>
      <SwipeButton variant="ghost">Ghost</SwipeButton>
      <SwipeButton variant="danger">Delete project</SwipeButton>
    </div>
  ),
}

export const Sizes: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Swipe buttons come in small, medium, and large.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <SwipeButton size="small">Slide to pay</SwipeButton>
      <SwipeButton size="medium">Slide to pay</SwipeButton>
      <SwipeButton size="large">Slide to pay</SwipeButton>
    </div>
  ),
}

export const Loading: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'While loading, the handle stays at the end with a spinner and blocks interaction.',
      },
    },
  },
  args: {
    loading: true,
  },
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A disabled swipe button does not drag, confirm, or respond to presses.',
      },
    },
  },
  args: {
    disabled: true,
  },
}
