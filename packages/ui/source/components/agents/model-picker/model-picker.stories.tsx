import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { ModelPicker } from './model-picker.js'

const models = [
  {
    description: 'Quick answers, low cost.',
    label: 'Haiku',
    provider: 'Anthropic',
    value: 'haiku',
  },
  {
    description: 'Balanced for everyday work.',
    label: 'Sonnet',
    provider: 'Anthropic',
    value: 'sonnet',
  },
  {
    description: 'The most capable, for hard problems.',
    label: 'Opus',
    provider: 'Anthropic',
    value: 'opus',
  },
  {
    description: 'Runs on your machine.',
    label: 'Local 7B',
    provider: 'Self-hosted',
    value: 'local',
  },
]

const meta = {
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A button that opens the list of models to choose from, grouped by provider, each with a line about it.',
      },
    },
  },
  title: 'Components/Agents/Model Picker',
  component: ModelPicker,
  tags: ['autodocs'],
  args: { models },
} satisfies Meta<typeof ModelPicker>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Nothing is chosen, so the button shows a hint.',
      },
    },
  },
}

export const Controlled: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Hold the chosen model in your own state with `value` and `onValueChange`.',
      },
    },
  },
  render: (args) => {
    const [value, setValue] = useState<string | null>('sonnet')

    return <ModelPicker {...args} value={value} onValueChange={setValue} />
  },
}
