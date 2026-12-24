import { Countdown } from '@dotm4x/ui'
import { useState } from 'react'

const seconds = 2 * 86_400 + 3 * 3_600 + 4 * 60 + 5

export default function WithDays() {
  const [to] = useState(() => Date.now() + seconds * 1000)

  return <Countdown to={to} showDays label="Launch in" />
}
