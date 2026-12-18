import { Button, Paragraph, Stack, TextHighlight } from '@dotm4x/ui'
import { RotateCcw } from '@dotm4x/ui/icons'
import { useState } from 'react'

export default function Colors() {
  const [run, setRun] = useState(0)

  return (
    <Stack align="center">
      <Paragraph style={{ fontSize: '1.25rem' }} key={run}>
        <TextHighlight>Info, the default</TextHighlight>,{' '}
        <TextHighlight color="#fde047">a yellow marker</TextHighlight>, and{' '}
        <TextHighlight color="#86efac">a green one</TextHighlight>.
      </Paragraph>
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
