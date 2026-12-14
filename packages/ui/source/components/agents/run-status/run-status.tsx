import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

import { Square } from '../../../icons/index.js'
import { Button } from '../../actions/button/button.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { formatDuration } from '../../internal/helpers/format-duration.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Trace, type TraceStatus } from '../trace/trace.js'

import { messages } from './messages.js'

import './run-status.css'

/** Props for {@link RunStatus}, in addition to native `div` attributes. */
export type RunStatusProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Where the run is. */
  status: TraceStatus
  /** What the run is doing now, such as `Searching the web`. Defaults to the name of the status. */
  children?: ReactNode | undefined
  /** How long the run has taken, in seconds. */
  elapsed?: number | undefined
  /** Called when someone presses stop. The button is shown only while the run is `running`. */
  onStop?: (() => void) | undefined
  /** Text of the stop button. Defaults to the translated `Stop`. */
  stopLabel?: string | undefined
}

/**
 * Where a run of an agent is, as an icon, what it is doing now, and how long it has taken. It is a
 * status, so a change is announced politely, and while the run goes on it offers a stop button.
 */
export const RunStatus = forwardRef<HTMLDivElement, RunStatusProps>(function RunStatus(
  { children, className, elapsed, onStop, status, stopLabel, ...props },
  ref,
) {
  const text = useMessages(messages)
  const locale = useLocale()
  const custom = children !== undefined && children !== null && children !== false

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('m4x-run-status', className)}
      data-status={status}
      role="status"
    >
      <Trace.Status {...(custom ? { 'aria-hidden': true } : { showLabel: true })} status={status} />
      {custom && <span className="m4x-run-status__label">{children}</span>}
      {elapsed !== undefined && (
        <span className="m4x-run-status__elapsed">{formatDuration(elapsed, locale)}</span>
      )}
      {status === 'running' && onStop && (
        <Button className="m4x-run-status__stop" size="small" variant="outline" onClick={onStop}>
          <Square aria-hidden="true" />
          {stopLabel ?? text.stop}
        </Button>
      )}
    </div>
  )
})
