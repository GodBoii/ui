import { forwardRef, type HTMLAttributes } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './drop-indicator.css'

export type DropIndicatorProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Edge of the positioned parent to mark.
   * @default 'top'
   */
  edge?: 'top' | 'bottom' | 'start' | 'end' | undefined
}

/** Marks the insertion edge without affecting hit testing. */
export const DropIndicator = forwardRef<HTMLDivElement, DropIndicatorProps>(function DropIndicator(
  { className, edge = 'top', ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      aria-hidden="true"
      className={classNames('m4x-drop-indicator', className)}
      data-edge={edge}
    />
  )
})
