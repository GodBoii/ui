'use client'

import { type HTMLMotionProps, motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

import { springLayout } from '../../../../styles/motion.js'

export interface DragLayoutItemProps extends HTMLMotionProps<'li'> {
  children?: ReactNode | undefined
}

/**
 * A list item whose position animates with the same spring as the reorder primitives. Use it for
 * items that open space or settle into a new slot around a drag.
 */
export function DragLayoutItem({ children, ...props }: DragLayoutItemProps): ReactNode {
  const reduceMotion = useReducedMotion()

  return (
    <motion.li
      {...props}
      layout="position"
      transition={reduceMotion ? { duration: 0 } : springLayout}
    >
      {children}
    </motion.li>
  )
}
