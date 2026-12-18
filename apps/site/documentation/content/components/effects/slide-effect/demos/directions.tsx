import { Badge, Button, Inline, SlideEffect, Stack } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

const directions = ['up', 'down', 'left', 'right'] as const

export default function Directions() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Inline gap={4} key={run}>
        {directions.map((direction, index) => (
          <SlideEffect key={direction} direction={direction} delay={index * 0.1}>
            <Badge>{direction}</Badge>
          </SlideEffect>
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
