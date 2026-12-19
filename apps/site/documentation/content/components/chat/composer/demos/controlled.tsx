import { Composer, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState('')

  return (
    <Stack gap={2} style={{ width: 'min(32rem, 100%)' }}>
      <Composer value={value} onSubmit={() => undefined} onValueChange={setValue}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
      <span>{value.length} characters</span>
    </Stack>
  )
}
