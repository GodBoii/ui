import { Button, Inline, Stack, Text, TextCounter } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Formats() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Inline gap={8} key={run}>
        <Stack gap={1} align="center">
          <strong style={{ fontSize: '2rem' }}>
            <TextCounter value={98.6} format={{ maximumFractionDigits: 1 }} />
          </strong>
          <Text tone="muted">Decimals</Text>
        </Stack>
        <Stack gap={1} align="center">
          <strong style={{ fontSize: '2rem' }}>
            <TextCounter value={0.42} format={{ style: 'percent' }} />
          </strong>
          <Text tone="muted">Percent</Text>
        </Stack>
        <Stack gap={1} align="center">
          <strong style={{ fontSize: '2rem' }}>
            <TextCounter value={2500} from={2000} duration={0.8} locale="de-DE" />
          </strong>
          <Text tone="muted">From 2000, in German</Text>
        </Stack>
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
