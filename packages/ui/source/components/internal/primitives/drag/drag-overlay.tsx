'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { classNames } from '../../helpers/class-names.js'

import type { DragOverlayController } from './use-drag-overlay.js'

import './drag.css'

export interface DragOverlayProps {
  /** Position controller from {@link useDragOverlay}. */
  controller: DragOverlayController
  /** Whether the overlay is shown. */
  open: boolean
  /** What the overlay shows, usually a copy of the dragged item. */
  children?: ReactNode | undefined
  /** Additional class of the overlay. */
  className?: string | undefined
  /** Width of the dragged source in pixels. */
  width?: number | undefined
}

/** Renders a floating copy of the dragged item in a portal, following the pointer. */
export function DragOverlay({
  children,
  className,
  controller,
  open,
  width,
}: DragOverlayProps): ReactNode {
  if (!open || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <motion.div
      className={classNames('m4x-drag-overlay', className)}
      style={{
        x: controller.x,
        y: controller.y,
        ...(width === undefined ? {} : { width }),
      }}
    >
      {children}
    </motion.div>,
    document.body,
  )
}
