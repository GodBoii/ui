import { Button, Inline, Reasoning, Stack } from '@dotm4x/ui'
import { useEffect, useState } from 'react'

export default function Lifecycle() {
  const [seconds, setSeconds] = useState<number | null>(null)
  const [thinking, setThinking] = useState(false)

  useEffect(() => {
    if (!thinking) {
      return undefined
    }

    const timer = setInterval(() => {
      setSeconds((current) => (current ?? 0) + 1)
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [thinking])

  return (
    <Stack gap={4} style={{ width: 'min(28rem, 100%)' }}>
      <Inline gap={2}>
        <Button
          size="small"
          variant="outline"
          onClick={() => {
            setSeconds(0)
            setThinking(true)
          }}
        >
          Think
        </Button>
        <Button
          disabled={!thinking}
          size="small"
          variant="outline"
          onClick={() => {
            setThinking(false)
          }}
        >
          Done
        </Button>
      </Inline>
      {seconds !== null && (
        <Reasoning duration={seconds} streaming={thinking}>
          I should check the component first, then the styles that it uses.
        </Reasoning>
      )}
    </Stack>
  )
}
