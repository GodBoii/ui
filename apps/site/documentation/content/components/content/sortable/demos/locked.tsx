import { Sortable } from '@dotm4x/ui'
import { useState } from 'react'

export default function Locked() {
  const [steps, setSteps] = useState(['Draft', 'Review', 'Publish'])

  return (
    <div style={{ width: '100%' }}>
      <Sortable<string> aria-label="Steps" disabled value={steps} onValueChange={setSteps}>
        {steps.map((step) => (
          <Sortable.Item key={step} label={step} value={step} />
        ))}
      </Sortable>
    </div>
  )
}
