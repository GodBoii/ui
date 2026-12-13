import { ModelPicker } from '@dotm4x/ui'
import { useState } from 'react'

const models = [
  { label: 'Haiku', provider: 'Anthropic', value: 'haiku' },
  { label: 'Sonnet', provider: 'Anthropic', value: 'sonnet' },
  { label: 'Opus', provider: 'Anthropic', value: 'opus' },
]

export default function Controlled() {
  const [value, setValue] = useState<string | null>('sonnet')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <ModelPicker models={models} value={value} onValueChange={setValue} />
      <span>Chosen: {value}</span>
    </div>
  )
}
