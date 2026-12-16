import type { HTMLAttributes, ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './ruler.css'

export type RulerProps = HTMLAttributes<HTMLDivElement> & {
  /** Visible length in screen pixels. */
  length: number
  /** Screen offset of the zero mark. */
  offset?: number | undefined
  /**
   * Screen pixels per unit.
   * @default 1
   */
  zoom?: number | undefined
  /**
   * Minimum interval in units.
   * @default 50
   */
  interval?: number | undefined
  /**
   * Axis to measure.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical' | undefined
  /** Convert units to display text. */
  format?: (value: number) => string
}

export function Ruler({
  length,
  offset = 0,
  zoom = 1,
  interval = 50,
  orientation = 'horizontal',
  format = String,
  className,
  style,
  ...props
}: RulerProps): ReactElement {
  const vertical = orientation === 'vertical'
  const step =
    interval > 0 && zoom > 0 ? interval * Math.max(1, Math.ceil(40 / (interval * zoom))) : 50
  const gap = step * zoom
  const start = Math.ceil(-offset / gap)
  const count =
    gap > 0 && Number.isFinite(length)
      ? Math.max(0, Math.min(2000, Math.floor((length - offset) / gap) - start + 1))
      : 0
  return (
    <div
      {...props}
      aria-hidden="true"
      className={classNames('m4x-ruler', className)}
      data-vertical={vertical || undefined}
      style={{ [vertical ? 'height' : 'width']: length, ...style }}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={start + i}
          className="m4x-ruler__tick"
          style={{ [vertical ? 'top' : 'left']: offset + (start + i) * gap }}
        >
          {format((start + i) * step)}
        </span>
      ))}
    </div>
  )
}
