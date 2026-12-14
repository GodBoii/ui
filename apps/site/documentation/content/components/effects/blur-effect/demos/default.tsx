import { BlurEffect, Button, Card, Stack } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Default() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      {/* A new key starts it over. */}
      <BlurEffect key={run}>
        <Card style={{ padding: '1.5rem 2rem' }}>
          <strong>Blur in</strong>
        </Card>
      </BlurEffect>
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
