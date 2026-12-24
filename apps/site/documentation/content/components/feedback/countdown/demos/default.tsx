import { Countdown } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [to] = useState(() => new Date(Date.now() + 5 * 60 * 1000))

  return <Countdown to={to} label="Offer ends in" />
}
