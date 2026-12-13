import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import {
  TraceContent,
  TraceList,
  TraceRoot,
  TraceStatusIcon,
  TraceTrigger,
} from './parts/sections.js'
import type { TraceProps } from './types.js'

import './trace.css'

export type {
  TraceContentProps,
  TraceListProps,
  TraceProps,
  TraceStatus,
  TraceStatusProps,
  TraceTriggerProps,
} from './types.js'

/**
 * One entry of what an agent does: a status, a title, a line of detail, and, when there is more to
 * say, a section that opens. It is the base of the agent components, which fill it with their own
 * content. Chain entries with `Trace.List` to draw the path they follow.
 */
export interface TraceComponent extends ForwardRefExoticComponent<
  TraceProps & RefAttributes<HTMLDivElement>
> {
  /** The row that names the entry, with its status, and opens the content. */
  Trigger: typeof TraceTrigger
  /** What opens: the detail of the entry. */
  Content: typeof TraceContent
  /** Chains entries, joined by a line that runs from one status to the next. */
  List: typeof TraceList
  /** Shows a status on its own, as an icon with a name for assistive technology. */
  Status: typeof TraceStatusIcon
}

export const Trace: TraceComponent = Object.assign(TraceRoot, {
  Trigger: TraceTrigger,
  Content: TraceContent,
  List: TraceList,
  Status: TraceStatusIcon,
})
