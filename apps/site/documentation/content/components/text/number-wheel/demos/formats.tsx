import { Button, Inline, NumberWheel, Stack, Text } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Formats() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Inline gap={8} key={run}>
        <Stack gap={1} align="center">
          <strong style={{ fontSize: '2rem' }}>
            <NumberWheel value={1234567} />
          </strong>
          <Text tone="muted">Grouped</Text>
        </Stack>
        <Stack gap={1} align="center">
          <strong style={{ fontSize: '2rem' }}>
            <NumberWheel value={4.8} format={{ minimumFractionDigits: 1 }} />
          </strong>
          <Text tone="muted">Decimals</Text>
        </Stack>
        <Stack gap={1} align="center">
          <strong style={{ fontSize: '2rem' }}>
            <NumberWheel value={89} format={{ style: 'percent' }} />
          </strong>
          <Text tone="muted">Percent</Text>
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
