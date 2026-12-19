import { Button, Card, Inline, Stack, ZoomEffect } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function From() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Inline gap={4} key={run}>
        {[0.9, 0.5, 0].map((from) => (
          <ZoomEffect key={from} from={from}>
            <Card style={{ padding: '1.5rem 2rem' }}>
              <strong>from {from}</strong>
            </Card>
          </ZoomEffect>
        ))}
      </Inline>
      <Button
        size="small"
        variant="outline"
        onClick={() => {
          setRun(run + 1)
        }}
      >
        <RotateCcw />
        Replay
      </Button>
    </Stack>
  )
}
