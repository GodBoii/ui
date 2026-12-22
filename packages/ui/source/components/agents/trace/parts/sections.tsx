import {
  Children,
  forwardRef,
  type HTMLAttributes,
  type ReactElement,
  type Ref,
  useContext,
  useRef,
} from 'react'

import { Ban, Check, ChevronDown, Circle, CircleAlert, Clock } from '../../../../icons/index.js'
import { Collapsible } from '../../../content/collapsible/collapsible.js'
import { Highlight } from '../../../effects/highlight/highlight.js'
import { useHighlightTarget } from '../../../effects/highlight/use-highlight-target.js'
import { Spinner } from '../../../feedback/spinner/spinner.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { traceContext } from '../context.js'
import { messages } from '../messages.js'
import type {
  TraceContentProps,
  TraceListProps,
  TraceProps,
  TraceStatus,
  TraceStatusProps,
  TraceTriggerProps,
} from '../types.js'

const icons: { [status in TraceStatus]: ReactElement } = {
  pending: <Circle aria-hidden="true" />,
  running: <Spinner aria-hidden="true" size="small" />,
  waiting: <Clock aria-hidden="true" />,
  complete: <Check aria-hidden="true" />,
  error: <CircleAlert aria-hidden="true" />,
  cancelled: <Ban aria-hidden="true" />,
}

export const TraceRoot = forwardRef<HTMLDivElement, TraceProps>(function TraceRoot(
  { children, className, expandable = true, status = 'pending', ...props },
  ref,
) {
  return (
    <traceContext.Provider value={{ expandable, status }}>
      <Collapsible
        {...omitUndefined(props)}
        ref={ref}
        className={classNames('m4x-trace', className)}
        data-status={status}
      >
        {children}
      </Collapsible>
    </traceContext.Provider>
  )
})

export const TraceStatusIcon = forwardRef<HTMLSpanElement, TraceStatusProps>(
  function TraceStatusIcon({ className, showLabel = false, status, ...props }, ref) {
    const text = useMessages(messages)

    return (
      <span
        {...props}
        ref={ref}
        className={classNames('m4x-trace__status', className)}
        data-status={status}
      >
        <span
          className="m4x-trace__icon"
          {...(showLabel ? { 'aria-hidden': true } : { 'aria-label': text[status], role: 'img' })}
        >
          {icons[status]}
        </span>
        {showLabel && <span className="m4x-trace__status-label">{text[status]}</span>}
      </span>
    )
  },
)

export const TraceTrigger = forwardRef<HTMLButtonElement, TraceTriggerProps>(function TraceTrigger(
  { children, className, icon, meta, ...props },
  ref,
) {
  const { expandable, status } = useContext(traceContext)
  const text = useMessages(messages)
  const divAttributes = { ...props }
  delete divAttributes.type
  delete divAttributes.disabled
  delete divAttributes.form
  delete divAttributes.name
  delete divAttributes.value
  const attributes = divAttributes as unknown as HTMLAttributes<HTMLDivElement>
  const marker = (
    <span
      className="m4x-trace__icon"
      {...(icon === undefined ? { 'aria-label': text[status], role: 'img' } : {})}
    >
      {icon ?? icons[status]}
    </span>
  )
  const content = (
    <>
      {marker}
      <span className="m4x-trace__title">{children}</span>
      {meta !== undefined && <span className="m4x-trace__meta">{meta}</span>}
      {expandable && <ChevronDown aria-hidden="true" className="m4x-trace__chevron" />}
    </>
  )

  return expandable ? (
    <Collapsible.Trigger
      {...props}
      ref={ref}
      className={classNames('m4x-trace__trigger', className)}
    >
      {content}
    </Collapsible.Trigger>
  ) : (
    <div
      {...attributes}
      ref={ref as unknown as Ref<HTMLDivElement>}
      className={classNames('m4x-trace__trigger', className)}
    >
      {content}
    </div>
  )
})

export const TraceContent = forwardRef<HTMLDivElement, TraceContentProps>(function TraceContent(
  { className, ...props },
  ref,
) {
  return (
    <Collapsible.Content
      {...props}
      ref={ref}
      className={classNames('m4x-trace__content', className)}
    />
  )
})

export const TraceList = forwardRef<HTMLOListElement, TraceListProps>(function TraceList(
  { children, className, ...props },
  ref,
) {
  const container = useRef<HTMLDivElement>(null)
  // One highlight glides between the rows that can be opened, as it does in the other lists.
  const highlight = useHighlightTarget({
    containerRef: container,
    enabled: true,
    selector: 'button.m4x-trace__trigger',
  })

  return (
    <div
      ref={container}
      className="m4x-trace__scroll"
      onBlurCapture={highlight.handleBlurCapture}
      onFocusCapture={highlight.handleFocusCapture}
      onPointerLeave={highlight.handlePointerLeave}
      onPointerOver={highlight.handlePointerOver}
    >
      <Highlight followTargetShape />
      <ol {...props} ref={ref} className={classNames('m4x-trace__list', className)}>
        {Children.toArray(children).map((child, index) => (
          <li key={index} className="m4x-trace__item">
            {child}
          </li>
        ))}
      </ol>
    </div>
  )
})
