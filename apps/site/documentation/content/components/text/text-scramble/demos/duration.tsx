import { Button, Stack, TextScramble } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Duration() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center" key={run}>
      {(['400 ms', '900 ms', '2000 ms'] as const).map((label) => (
        <strong key={label} style={{ fontSize: '1.5rem' }}>
          <TextScramble duration={Number.parseInt(label, 10)}>{label}</TextScramble>
        </strong>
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
