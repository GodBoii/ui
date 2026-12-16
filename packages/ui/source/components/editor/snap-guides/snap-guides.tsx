import type { HTMLAttributes, ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './snap-guides.css'

export type SnapGuidesProps = HTMLAttributes<HTMLDivElement> & {
  /** Vertical guides in local pixels. */
  x?: readonly number[] | undefined
  /** Horizontal guides in local pixels. */
  y?: readonly number[] | undefined
}

/** Show the alignment candidates chosen by the application's snapping policy. */
export function SnapGuides({ x = [], y = [], className, ...props }: SnapGuidesProps): ReactElement {
  return (
    <div {...props} className={classNames('m4x-snap-guides', className)} aria-hidden="true">
      {[...new Set(x)].map((n) => (
        <span key={`x${String(n)}`} className="m4x-snap-guides__vertical" style={{ left: n }} />
      ))}
      {[...new Set(y)].map((n) => (
        <span key={`y${String(n)}`} className="m4x-snap-guides__horizontal" style={{ top: n }} />
      ))}
    </div>
  )
}
