'use client'

import { animate, type MotionValue, useMotionValue, useReducedMotion } from 'motion/react'
import { useCallback, useMemo } from 'react'

import { springLayout } from '../../../../styles/motion.js'

/** Motion values for an overlay that follows the pointer during a drag. */
export interface DragOverlayController {
  x: MotionValue<number>
  y: MotionValue<number>
  move: (x: number, y: number) => void
  settleTo: (x: number, y: number) => Promise<void>
}

/** Creates the position controller for a {@link DragOverlay}. */
export function useDragOverlay(): DragOverlayController {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const reduceMotion = useReducedMotion()
  const move = useCallback(
    (nextX: number, nextY: number) => {
      x.set(nextX)
      y.set(nextY)
    },
    [x, y],
  )
  const settleTo = useCallback(
    async (nextX: number, nextY: number) => {
      if (reduceMotion) {
        x.set(nextX)
        y.set(nextY)
        return
      }

      const transition = { ...springLayout, velocity: 0 }
      await Promise.all([
        animate(x, nextX, transition).finished,
        animate(y, nextY, transition).finished,
      ])
    },
    [reduceMotion, x, y],
  )

  return useMemo(() => ({ x, y, move, settleTo }), [move, settleTo, x, y])
}
