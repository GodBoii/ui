import { Connection, ConnectionHandle } from '@dotm4x/ui'
import { useState } from 'react'

const output = { x: 30, y: 26 }
const input = { x: 210, y: 90 }

export default function Example() {
  const [origin, setOrigin] = useState<'output' | 'input' | null>(null)
  const [connection, setConnection] = useState<'output' | 'input' | null>(null)

  function activate(port: 'output' | 'input') {
    if (origin && origin !== port) {
      setConnection(connection ? null : origin)
      setOrigin(null)
    } else {
      setOrigin(origin === port ? null : port)
    }
  }

  return (
    <div style={{ position: 'relative', width: 240, height: 116 }}>
      {connection && (
        <Connection
          from={connection === 'output' ? output : input}
          to={connection === 'output' ? input : output}
        />
      )}
      <ConnectionHandle
        label="First port"
        active={origin === 'output'}
        style={{ position: 'absolute', left: output.x, top: output.y, translate: '-50% -50%' }}
        onClick={() => {
          activate('output')
        }}
      />
      <ConnectionHandle
        label="Second port"
        active={origin === 'input'}
        style={{ position: 'absolute', left: input.x, top: input.y, translate: '-50% -50%' }}
        onClick={() => {
          activate('input')
        }}
      />
      <span role="status" className="m4x-visually-hidden">
        {connection ? 'Ports connected.' : 'Ports disconnected.'}
      </span>
    </div>
  )
}
