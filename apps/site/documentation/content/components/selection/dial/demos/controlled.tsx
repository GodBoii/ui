import { Dial, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState(1)

  return (
    <Stack style={{ width: 'min(100%, 18rem)' }}>
      <Dial
        label="Playback speed"
        min={0.5}
        max={2}
        step={0.25}
        value={value}
        onValueChange={setValue}
        formatValue={(current) => `${String(current)}x`}
        showValue
      />
      <output>Speed: {value}x</output>
    </Stack>
  )
}
