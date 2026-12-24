import { Button, MeterRing } from '@dotm4x/ui'
import { useState } from 'react'

export default function Animated() {
  const [value, setValue] = useState(20)

  return (
    <div
      style={{
        display: 'grid',
        justifyItems: 'center',
        gap: 'var(--m4x-spacing-4)',
      }}
    >
      <MeterRing showValue label="Import" value={value} />
      <Button
        variant="outline"
        onClick={() => {
          setValue((current) => (current >= 100 ? 0 : current + 20))
        }}
      >
        {value >= 100 ? 'Start over' : 'Advance'}
      </Button>
    </div>
  )
}
