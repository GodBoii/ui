import { useLayoutEffect, useRef, useState } from 'react'

import { durationEnter } from '../../../styles/motion.js'

/**
 * Marks a shared popup while it moves from one trigger to another. Any other change of position, as
 * when the page scrolls, must follow the trigger at once.
 */
export function useTravel(trigger: string | null | undefined): '' | undefined {
  const [travelling, setTravelling] = useState(false)
  const previous = useRef(trigger)

  useLayoutEffect(() => {
    const from = previous.current
    previous.current = trigger

    if (!from || !trigger || from === trigger) {
      setTravelling(false)
      return undefined
    }

    setTravelling(true)
    // Wait for the travel motion plus a small margin instead of guessing a separate duration.
    const timer = setTimeout(
      () => {
        setTravelling(false)
      },
      durationEnter * 1000 + 240,
    )

    return () => {
      clearTimeout(timer)
    }
  }, [trigger])

  return travelling ? '' : undefined
}
