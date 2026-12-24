import { Countdown, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Sizes() {
  const [to] = useState(() => Date.now() + 2 * 60 * 1000)

  return (
    <Stack gap={4}>
      <Countdown to={to} size="small" label="Offer ends in" />
      <Countdown to={to} size="medium" label="Offer ends in" />
      <Countdown to={to} size="large" label="Offer ends in" />
    </Stack>
  )
}
