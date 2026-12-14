import { forwardRef, type ReactNode, useState } from 'react'

import { Brain } from '../../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { formatDuration } from '../../internal/helpers/format-duration.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Trace, type TraceProps } from '../trace/trace.js'

import { messages } from './messages.js'

import './reasoning.css'

/** Props for {@link Reasoning}, in addition to those of {@link Trace} except its status. */
export type ReasoningProps = Omit<TraceProps, 'children' | 'expandable' | 'status'> & {
  /**
   * Whether the assistant is still thinking. While it is, the section is open and shows a
   * spinner. When it ends, the section closes by itself unless someone has opened it.
   * @default `false`
   */
  streaming?: boolean | undefined
  /** How long it thought, in seconds. It is written in the title once the thinking ends. */
  duration?: number | undefined
  /** The thinking, such as the text or a `Markdown`. */
  children?: ReactNode | undefined
}

/**
 * The thinking of an assistant, which people can read or leave closed. It opens while the
 * assistant thinks, closes when it is done, and then reads `Thought for 4 seconds`.
 */
export const Reasoning = forwardRef<HTMLDivElement, ReasoningProps>(function Reasoning(
  { children, className, defaultOpen, duration, onOpenChange, open, streaming = false, ...props },
  ref,
) {
  const text = useMessages(messages)
  const locale = useLocale()
  const [followed, setFollowed] = useState(streaming)
  const [state, setState] = useState(defaultOpen ?? streaming)

  // Each time the thinking starts or ends, the section follows it.
  if (followed !== streaming) {
    setFollowed(streaming)
    setState(streaming)
  }

  let title = text.thinking

  if (!streaming) {
    title =
      duration === undefined
        ? text.thought
        : text.thoughtFor(formatDuration(duration, locale, 'long'))
  }

  return (
    <Trace
      {...props}
      ref={ref}
      className={classNames('m4x-reasoning', className)}
      open={open ?? state}
      status={streaming ? 'running' : 'complete'}
      onOpenChange={(next) => {
        setState(next)
        onOpenChange?.(next)
      }}
    >
      <Trace.Trigger icon={streaming ? undefined : <Brain aria-hidden="true" />}>
        {title}
      </Trace.Trigger>
      <Trace.Content>
        <div className="m4x-reasoning__body">{children}</div>
      </Trace.Content>
    </Trace>
  )
})
