import { Button, Stack, Text, TextTyping } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Speed() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center" key={run}>
      {[30, 60, 120].map((speed) => (
        <Text key={speed}>
          <Text tone="muted" render={<span />}>
            {speed} ms per letter:{' '}
          </Text>
          <TextTyping speed={speed}>The quick brown fox.</TextTyping>
        </Text>
      ))}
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
