import { forwardRef, type HTMLAttributes } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './selection-box.css'

export interface SelectionBounds {
  /** Horizontal position in local pixels. */
  x: number
  /** Vertical position in local pixels. */
  y: number
  /** Horizontal extent. */
  width: number
  /** Vertical extent. */
  height: number
}

export type SelectionBoxProps = HTMLAttributes<HTMLDivElement> & {
  /** Rectangle relative to the positioned parent. */
  bounds: SelectionBounds
}

/** A non-interactive selection outline. */
export const SelectionBox = forwardRef<HTMLDivElement, SelectionBoxProps>(function SelectionBox(
  { bounds: { x, y, width, height }, className, style, ...props },
  ref,
) {
  return (
    <div
      {...props}
      aria-hidden="true"
      ref={ref}
      className={classNames('m4x-selection-box', className)}
      style={{ left: x, top: y, width, height, ...style }}
    />
  )
})
