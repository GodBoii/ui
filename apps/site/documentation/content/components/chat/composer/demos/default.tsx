import { Composer, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [sent, setSent] = useState<string | null>(null)

  return (
    <Stack gap={2} style={{ width: 'min(32rem, 100%)' }}>
      <Composer onSubmit={setSent}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
      {sent !== null && <span>Sent: {sent}</span>}
    </Stack>
  )
}
