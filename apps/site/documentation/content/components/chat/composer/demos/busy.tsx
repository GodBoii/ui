import { Composer } from '@dotm4x/ui'
import { useState } from 'react'

export default function Busy() {
  const [busy, setBusy] = useState(false)

  return (
    <div style={{ width: 'min(32rem, 100%)' }}>
      <Composer
        busy={busy}
        onStop={() => {
          setBusy(false)
        }}
        onSubmit={() => {
          setBusy(true)
        }}
      >
        <Composer.Input />
        <Composer.Actions>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
    </div>
  )
}
