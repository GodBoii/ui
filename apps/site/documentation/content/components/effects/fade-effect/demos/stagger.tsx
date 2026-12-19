import { Button, Card, FadeEffect, Inline, Stack } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Stagger() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Inline gap={4} key={run}>
        {['One', 'Two', 'Three'].map((title, index) => (
          <FadeEffect key={title} delay={index * 0.25}>
            <Card style={{ padding: '1.5rem 2rem' }}>
              <strong>{title}</strong>
            </Card>
          </FadeEffect>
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
