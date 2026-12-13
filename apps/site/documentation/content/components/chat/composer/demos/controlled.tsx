import { Composer } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState('')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 'min(32rem, 100%)' }}>
      <Composer value={value} onSubmit={() => undefined} onValueChange={setValue}>
        <Composer.Input />
        <Composer.Actions>
          <Composer.Submit />
        </Composer.Actions>
      </Composer>
      <span>{value.length} characters</span>
    </div>
  )
}
