import { Button, PinPad, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState('')

  return (
    <Stack style={{ width: 'fit-content' }}>
      <PinPad label="Enter PIN" value={value} onValueChange={setValue} />
      <Button disabled={value.length < 4}>Continue</Button>
    </Stack>
  )
}
