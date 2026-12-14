import { forwardRef, type ReactNode, useId } from 'react'

import { CodeBlock } from '../../content/code-block/code-block.js'
import { useHighlightedCode } from '../../content/code-block/highlighter.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { formatDuration } from '../../internal/helpers/format-duration.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Trace, type TraceProps, type TraceStatus } from '../trace/trace.js'

import { messages } from './messages.js'

import './tool-call.css'

/** Props for {@link ToolCall}, in addition to those of {@link Trace} except its status. */
export type ToolCallProps = Omit<TraceProps, 'children' | 'expandable' | 'status'> & {
  /** The name of the tool, as the assistant called it. */
  name: string
  /**
   * Where the call is.
   * @default `'running'`
   */
  status?: TraceStatus | undefined
  /** What the tool was called with. A text is shown as it is, anything else as JSON. */
  input?: unknown
  /** What the tool returned. A text is shown as it is, anything else as JSON. */
  output?: unknown
  /** Why the call failed. It is shown in place of the output. */
  error?: ReactNode | undefined
  /** How long the call took, in seconds. It is written at the end of the row. */
  duration?: number | undefined
  /** Replaces the icon of the status, such as a picture of the tool. */
  icon?: ReactNode | undefined
  /** More content after the input and the output, such as a preview of what the tool made. */
  children?: ReactNode | undefined
}

function asText(value: unknown): { code: string; language: string } {
  if (typeof value === 'string') {
    return { code: value, language: 'text' }
  }

  try {
    const json = JSON.stringify(value, null, 2) as string | undefined

    return { code: json ?? String(value), language: 'json' }
  } catch {
    return { code: String(value), language: 'text' }
  }
}

function Payload({ label, value }: { label: string; value: unknown }) {
  const { code, language } = asText(value)
  const lines = useHighlightedCode(code, language)
  const id = useId()

  return (
    <section aria-labelledby={id} className="m4x-tool-call__section">
      <h4 className="m4x-tool-call__label" id={id}>
        {label}
      </h4>
      <CodeBlock size="small">
        <CodeBlock.Actions>
          <CodeBlock.CopyButton value={code} />
        </CodeBlock.Actions>
        <CodeBlock.Content wrap>
          {lines.map((line, index) => (
            <CodeBlock.Line key={index}>{line}</CodeBlock.Line>
          ))}
        </CodeBlock.Content>
      </CodeBlock>
    </section>
  )
}

/**
 * A call that an assistant made to a tool, with its name, where it is, how long it took, and, when
 * opened, what it was called with and what it returned. Anything that is not text is shown as JSON.
 */
export const ToolCall = forwardRef<HTMLDivElement, ToolCallProps>(function ToolCall(
  {
    children,
    className,
    defaultOpen,
    duration,
    error,
    icon,
    input,
    name,
    output,
    status = 'running',
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const locale = useLocale()
  const failed = error !== undefined && error !== null && error !== false

  return (
    <Trace
      {...props}
      ref={ref}
      className={classNames('m4x-tool-call', className)}
      defaultOpen={defaultOpen ?? failed}
      status={failed && status === 'running' ? 'error' : status}
    >
      <Trace.Trigger
        {...(icon !== undefined && { icon })}
        {...(duration !== undefined && { meta: formatDuration(duration, locale) })}
      >
        <code className="m4x-tool-call__name">{name}</code>
      </Trace.Trigger>
      <Trace.Content>
        <div className="m4x-tool-call__body">
          {input !== undefined && <Payload label={text.input} value={input} />}
          {failed ? (
            <section className="m4x-tool-call__section">
              <h4 className="m4x-tool-call__label">{text.error}</h4>
              <div className="m4x-tool-call__error" role="alert">
                {error}
              </div>
            </section>
          ) : (
            output !== undefined && <Payload label={text.output} value={output} />
          )}
          {children}
        </div>
      </Trace.Content>
    </Trace>
  )
})
