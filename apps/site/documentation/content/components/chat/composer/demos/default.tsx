import { Composer } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [sent, setSent] = useState<string | null>(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 'min(32rem, 100%)' }}>
      <Composer onSubmit={setSent}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
      {sent !== null && <span>Sent: {sent}</span>}
    </div>
  )
}
