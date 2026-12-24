import type { Meta, StoryObj } from '@storybook/react-vite'

import { HoldButton } from './hold-button.js'

const meta = {
  title: 'Components/Actions/HoldButton',
  component: HoldButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Confirms a deliberate action after the button is held for a moment.',
      },
    },
  },
  args: {
    children: 'Hold to delete',
    variant: 'primary',
    size: 'medium',
    disabled: false,
    duration: 800,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
      description: 'The visual style of the button.',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the button.',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is non-interactive.',
    },
    duration: {
      control: { type: 'number', min: 100, step: 100 },
      description: 'How long the button must be held before it confirms, in milliseconds.',
    },
    onConfirm: { action: 'confirmed' },
  },
} satisfies Meta<typeof HoldButton>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Press and hold the button until the fill reaches the end to confirm. Releasing early, leaving the button, or pressing Escape cancels it, and the button returns to rest after it confirms.',
      },
    },
  },
}

export const Variants: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Hold buttons use the same visual variants as a button to communicate importance and intent.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
      <HoldButton variant="primary">Primary</HoldButton>
      <HoldButton variant="secondary">Secondary</HoldButton>
      <HoldButton variant="outline">Outline</HoldButton>
      <HoldButton variant="ghost">Ghost</HoldButton>
      <HoldButton variant="danger">Delete project</HoldButton>
    </div>
  ),
}

export const Sizes: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Hold buttons come in small, medium, and large.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <HoldButton size="small">Hold to pay</HoldButton>
      <HoldButton size="medium">Hold to pay</HoldButton>
      <HoldButton size="large">Hold to pay</HoldButton>
    </div>
  ),
}

export const Duration: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Set `duration` to ask for a longer or shorter hold before the action confirms.',
      },
    },
  },
  args: {
    children: 'Hold to pay',
    duration: 1600,
  },
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'A disabled hold button blocks interaction and cancels a hold in progress.',
      },
    },
  },
  args: {
    disabled: true,
  },
}
