import { motion, useReducedMotion } from 'motion/react'
import { type ReactElement, useLayoutEffect, useRef, useState } from 'react'

import { springSelector } from '../../../../styles/motion.js'

/** The background of the selected tab, which glides from one tab to the next. */
export function TabIndicator({ id }: { id: string }): ReactElement {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [radius, setRadius] = useState<number | undefined>()

  // Motion keeps the corners round while it stretches the indicator, but only knows them in pixels.
  useLayoutEffect(() => {
    if (ref.current) {
      setRadius(Number.parseFloat(getComputedStyle(ref.current).borderTopLeftRadius))
    }
  }, [])

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      className="m4x-tab-strip__indicator"
      layoutId={id}
      style={radius === undefined ? {} : { borderRadius: radius }}
      transition={reduceMotion ? { duration: 0 } : springSelector}
    />
  )
}
