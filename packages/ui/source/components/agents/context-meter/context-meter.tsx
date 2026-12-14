import { forwardRef, type HTMLAttributes } from 'react'

import { Meter } from '../../feedback/meter/meter.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './context-meter.css'

/** A part of what the context holds, such as the messages or the tools. */
export interface ContextMeterPart {
  /** What it is. */
  label: string
  /** How many tokens it takes. */
  value: number
}

/** Props for {@link ContextMeter}, in addition to native `div` attributes. */
export type ContextMeterProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** How many tokens the conversation takes now. */
  used: number
  /** How many tokens the model can hold. */
  max: number
  /**
   * From which share of the window the bar turns to the color of danger, from 0 to 1.
   * @default `0.9`
   */
  warnAt?: number | undefined
  /** What takes the tokens, as a list under the bar. */
  breakdown?: readonly ContextMeterPart[] | undefined
  /** Name of the meter. Defaults to the translated `Context`. */
  label?: string | undefined
}

/**
 * How much of the memory of a model a conversation has taken: a bar, the share, and the tokens
 * used of those available. It turns to the color of danger as the window fills, and can list
 * what takes the room.
 */
export const ContextMeter = forwardRef<HTMLDivElement, ContextMeterProps>(function ContextMeter(
  { breakdown, className, label, max, used, warnAt = 0.9, ...props },
  ref,
) {
  const text = useMessages(messages)
  const locale = useLocale()
  const compact = new Intl.NumberFormat(locale, { maximumFractionDigits: 1, notation: 'compact' })

  return (
    <div {...props} ref={ref} className={classNames('m4x-context-meter', className)}>
      <Meter
        label={label ?? text.context}
        showValue
        size="small"
        value={max > 0 ? (used / max) * 100 : 0}
        variant={max > 0 && used / max >= warnAt ? 'danger' : 'primary'}
        {...(locale !== undefined && { locale })}
      />
      <div className="m4x-context-meter__usage">
        {text.usage(compact.format(used), compact.format(max))}
      </div>
      {breakdown && breakdown.length > 0 && (
        <dl className="m4x-context-meter__breakdown">
          {breakdown.map((part) => (
            <div key={part.label} className="m4x-context-meter__part">
              <dt>{part.label}</dt>
              <dd>{compact.format(part.value)}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
})
