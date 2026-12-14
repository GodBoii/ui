import { ModelPicker } from '@dotm4x/ui'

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

export default function Default() {
  return <ModelPicker models={models} />
}
