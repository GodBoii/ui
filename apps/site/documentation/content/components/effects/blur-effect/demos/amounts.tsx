import { BlurEffect, Button, Card, Inline, Stack } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Amounts() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Inline gap={4} key={run}>
        {[4, 10, 24].map((amount) => (
          <BlurEffect key={amount} amount={amount} duration={1}>
            <Card style={{ padding: '1.5rem 2rem' }}>
              <strong>{amount}px</strong>
            </Card>
          </BlurEffect>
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
