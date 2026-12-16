import type { ReactElement, SVGProps } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './connection.css'

export interface ConnectionPoint {
  /** Local horizontal coordinate. */
  x: number
  /** Local vertical coordinate. */
  y: number
}

export type ConnectionProps = Omit<SVGProps<SVGSVGElement>, 'from' | 'to'> & {
  /** Source port. */
  from: ConnectionPoint
  /** Target port. */
  to: ConnectionPoint
  /**
   * Route between ports.
   * @default 'curve'
   */
  route?: 'curve' | 'line' | 'step' | undefined
  /** Supply a custom SVG path. */
  path?: string | undefined
}

export function Connection({
  from,
  to,
  route = 'curve',
  path,
  className,
  children,
  ...props
}: ConnectionProps): ReactElement {
  const start = `M${String(from.x)} ${String(from.y)}`
  const end = `${String(to.x)} ${String(to.y)}`
  const mid = String((from.x + to.x) / 2)
  const d = {
    line: `${start} L${end}`,
    step: `${start} H${mid} V${String(to.y)} H${String(to.x)}`,
    curve: `${start} C${mid} ${String(from.y)} ${mid} ${String(to.y)} ${end}`,
  }[route]
  return (
    <svg aria-hidden="true" {...props} className={classNames('m4x-connection', className)}>
      <path
        className="m4x-connection__path"
        pathLength={1}
        d={path ?? d}
        fill="none"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
      />
      {children}
    </svg>
  )
}
