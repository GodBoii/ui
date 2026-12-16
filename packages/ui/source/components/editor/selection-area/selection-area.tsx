import { type HTMLAttributes, type ReactElement, useState } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { usePointerGesture } from '../../internal/helpers/use-pointer-gesture.js'
import { type SelectionBounds, SelectionBox } from '../selection-box/index.js'

import './selection-area.css'

export type SelectionAreaProps = HTMLAttributes<HTMLDivElement> & {
  /** Candidate rectangles in local coordinates. */
  items: readonly (SelectionBounds & { id: string })[]
  /** Current selection. */
  value: readonly string[]
  /** IDs intersecting the finished rectangle. Shift adds to the selection. */
  onValueChange: (ids: string[]) => void
  /**
   * Parent scale.
   * @default 1
   */
  zoom?: number | undefined
  /** Require the whole item to be inside. */
  contained?: boolean | undefined
  /** Suspend selection. */
  disabled?: boolean | undefined
}

/** Start on the empty surface. Supply keyboard controls for individual items. */
export function SelectionArea({
  items,
  value,
  onValueChange,
  zoom = 1,
  contained,
  disabled,
  children,
  className,
  ...props
}: SelectionAreaProps): ReactElement {
  const [box, setBox] = useState<SelectionBounds | null>(null)
  const handlers = usePointerGesture((event) => {
    if (disabled || event.target !== event.currentTarget || zoom <= 0) return undefined
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / zoom,
      y = (event.clientY - rect.top) / zoom
    const initial = event.shiftKey ? value : []
    let bounds: SelectionBounds | undefined
    return {
      update(dx, dy) {
        bounds = {
          x: x + Math.min(0, dx / zoom),
          y: y + Math.min(0, dy / zoom),
          width: Math.abs(dx / zoom),
          height: Math.abs(dy / zoom),
        }
        setBox(bounds)
      },
      finish(cancelled) {
        setBox(null)
        if (cancelled || !bounds) return
        const { x: left, y: top, width, height } = bounds
        const right = left + width,
          bottom = top + height
        const hits = items.filter((item) =>
          contained
            ? item.x >= left &&
              item.y >= top &&
              item.x + item.width <= right &&
              item.y + item.height <= bottom
            : item.x < right &&
              item.y < bottom &&
              item.x + item.width > left &&
              item.y + item.height > top,
        )
        onValueChange([...new Set([...initial, ...hits.map((item) => item.id)])])
      },
    }
  })
  return (
    <div
      {...props}
      onPointerDown={(event) => {
        props.onPointerDown?.(event)
        handlers.onPointerDown(event)
      }}
      onPointerMove={(event) => {
        props.onPointerMove?.(event)
        handlers.onPointerMove(event)
      }}
      onPointerUp={(event) => {
        props.onPointerUp?.(event)
        handlers.onPointerUp(event)
      }}
      onPointerCancel={(event) => {
        props.onPointerCancel?.(event)
        handlers.onPointerCancel(event)
      }}
      onLostPointerCapture={(event) => {
        props.onLostPointerCapture?.(event)
        handlers.onLostPointerCapture(event)
      }}
      className={classNames('m4x-selection-area', className)}
    >
      {children}
      {box && <SelectionBox bounds={box} />}
    </div>
  )
}
