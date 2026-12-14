import { Button, Markdown } from '@dotm4x/ui'
import { useEffect, useState } from 'react'

const answer =
  'Here is the **short version**: the `Message` component shows [its parts](https://example.com/parts) by their type.\n\n```ts\nconst part = { type: "text", text: "Hi" }\n```\n\nTry it with **your own** types.'

export default function Streaming() {
  const [length, setLength] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) {
      return undefined
    }

    const timer = setInterval(() => {
      setLength((current) => {
        if (current >= answer.length) {
          setRunning(false)

          return current
        }

        return current + 3
      })
    }, 60)

    return () => {
      clearInterval(timer)
    }
  }, [running])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 'min(36rem, 100%)' }}>
      <div>
        <Button
          size="small"
          variant="outline"
          onClick={() => {
            setLength(0)
            setRunning(true)
          }}
        >
          {running ? 'Streaming…' : 'Stream'}
        </Button>
      </div>
      <Markdown streaming={running}>{answer.slice(0, length)}</Markdown>
    </div>
  )
}
