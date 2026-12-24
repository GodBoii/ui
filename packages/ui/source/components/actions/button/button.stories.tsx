import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { CircleEllipsis, Plus, Search } from '../../../icons/index.js'

import { Button } from './button.js'

const meta = {
  title: 'Components/Actions/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'medium',
    disabled: false,
    loading: false,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
      description: 'The visual style of the button.',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'icon', 'icon-small', 'icon-large'],
      description: 'The size of the button.',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is non-interactive.',
    },
    loading: {
      control: 'boolean',
      description: 'Whether the action is in progress.',
    },
    onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof Button>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'The default button style used for primary actions.',
      },
    },
  },
}

export const Variants: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Buttons are available in several visual variants to communicate importance and intent.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Delete</Button>
    </div>
  ),
}

export const Sizes: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Buttons come in multiple sizes to fit different contexts.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
}

export const Icons: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Buttons can be rendered as icons for compact actions.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Button variant="ghost" size="icon" aria-label="Add item">
        <Plus aria-hidden="true" />
      </Button>

      <Button variant="outline" size="icon-small" aria-label="Search">
        <Search aria-hidden="true" size={20} />
      </Button>

      <Button variant="secondary" size="icon-large" aria-label="More options">
        <CircleEllipsis aria-hidden="true" />
      </Button>
    </div>
  ),
}

function LoadingDemo() {
  const [loading, setLoading] = useState(false)

  return (
    <Button
      loading={loading}
      onClick={() => {
        setLoading(true)
        // Stands for a request to a server.
        setTimeout(() => {
          setLoading(false)
        }, 1600)
      }}
    >
      Save changes
    </Button>
  )
}

export const Loading: StoryCase = {
  parameters: {
    docs: {
      description: {
        story:
          'Click to show a loading state while an action is in progress. The label stays, the spinner appears before it, and the button expands smoothly, then settles back.',
      },
    },
  },
  render: () => <LoadingDemo />,
}

export const Disabled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Disabled buttons prevent user interaction.',
      },
    },
  },
  args: {
    disabled: true,
  },
}

export const LongText: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Buttons automatically adjust their width to fit longer labels.',
      },
    },
  },
  args: {
    children: 'Continue to checkout',
  },
}
