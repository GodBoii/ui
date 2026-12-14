import type { HTMLAttributes, ReactNode } from 'react'

import type {
  CollapsibleContentProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from '../../content/collapsible/collapsible.js'

/**
 * Where a piece of work is. The agent components share these six, so a step, a tool call, and a
 * whole run read the same.
 */
export type TraceStatus = 'pending' | 'running' | 'waiting' | 'complete' | 'error' | 'cancelled'

/** Props for {@link Trace}, in addition to native `div` attributes. */
export type TraceProps = Omit<CollapsibleProps, 'children' | 'disabled'> & {
  /**
   * Where the work is. It sets the icon, the color, and the name the status has for assistive
   * technology.
   * @default `'pending'`
   */
  status?: TraceStatus | undefined
  /**
   * Whether there is something to open. Without it, the trigger is plain text with no button
   * and no chevron, for an entry that has nothing more to say.
   * @default `true`
   */
  expandable?: boolean | undefined
  /** `Trace.Trigger` and `Trace.Content`. */
  children?: ReactNode | undefined
}

/** Props for {@link Trace.Trigger}, in addition to native `button` attributes. */
export type TraceTriggerProps = Omit<CollapsibleTriggerProps, 'children'> & {
  /** The title of the entry. */
  children: ReactNode
  /** Replaces the icon of the status, such as a picture of the tool. */
  icon?: ReactNode | undefined
  /** Small text at the end, such as how long it took. */
  meta?: ReactNode | undefined
}

/** Props for {@link Trace.Content}, in addition to native `div` attributes. */
export type TraceContentProps = CollapsibleContentProps

/** Props for {@link Trace.List}, in addition to native `ol` attributes. */
export type TraceListProps = Omit<HTMLAttributes<HTMLOListElement>, 'children'> & {
  /** One `Trace` for each entry. Each is put in its own list item. */
  children?: ReactNode | undefined
}

/** Props for {@link Trace.Status}, in addition to native `span` attributes. */
export type TraceStatusProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** The status to show. */
  status: TraceStatus
  /**
   * Whether the name of the status is written beside the icon. Otherwise only assistive technology
   * hears it.
   * @default `false`
   */
  showLabel?: boolean | undefined
}
