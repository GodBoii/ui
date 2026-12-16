import { ConnectionHandle } from '@dotm4x/ui'
import { useState } from 'react'

export default function Example() {
  const [active, setActive] = useState(false)
  return (
    <ConnectionHandle
      label="Connect output"
      active={active}
      onClick={() => {
        setActive(!active)
      }}
    />
  )
}
