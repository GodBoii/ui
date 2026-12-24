import {
  forwardRef,
  Fragment,
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { NumberFlow } from '../../content/number-flow/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './countdown.css'

/** Available countdown sizes. */
export type CountdownSize = 'small' | 'medium' | 'large'

/** Props for {@link Countdown}, in addition to native `div` attributes. */
export type CountdownProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'> & {
  /** Target moment: a `Date` or a timestamp in milliseconds. A past or invalid target shows zero. */
  to: Date | number
  /**
   * Called once when a valid target reaches zero, including when the countdown mounts with a
   * past or zero target. An invalid target shows zero without calling it. Changing `to` lets the
   * next target complete too.
   */
  onComplete?: (() => void) | undefined
  /**
   * Shows a separate days unit. Without it, hours count the whole remaining time and can exceed
   * `24`.
   * @default `false`
   */
  showDays?: boolean | undefined
  /** Visible label before the units. It also names the countdown when `aria-label` is absent. */
  label?: ReactNode | undefined
  /**
   * Size preset. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: CountdownSize | undefined
}

interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function timestampOf(to: Date | number): number | null {
  const timestamp = to instanceof Date ? to.getTime() : to

  return Number.isFinite(timestamp) ? timestamp : null
}

function secondsUntil(target: number, now: number): number {
  return Math.max(0, Math.ceil((target - now) / 1000))
}

function splitSeconds(total: number, showDays: boolean): CountdownParts {
  const days = Math.floor(total / 86_400)

  return {
    days,
    hours: showDays ? Math.floor((total % 86_400) / 3_600) : Math.floor(total / 3_600),
    minutes: Math.floor((total % 3_600) / 60),
    seconds: total % 60,
  }
}

const countFormat: Intl.NumberFormatOptions = {
  minimumIntegerDigits: 2,
  useGrouping: false,
}

/**
 * Shows the time remaining until a target moment, ticking each second and stopping at zero. It
 * renders a `div` with the `timer` role whose updates are not announced every second, and forwards
 * its ref to that element.
 */
export const Countdown = forwardRef<HTMLDivElement, CountdownProps>(function Countdown(
  {
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    className,
    label,
    onComplete,
    showDays = false,
    size = 'medium',
    to,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const labelId = useId()
  const [, setTick] = useState(0)
  const completedTarget = useRef<number | null>(null)
  const onCompleteRef = useRef(onComplete)

  const target = timestampOf(to)
  const validTarget = target !== null
  const remaining = validTarget ? secondsUntil(target, Date.now()) : 0
  const complete = remaining === 0
  const parts = splitSeconds(remaining, showDays)

  const units = [
    ...(showDays ? [{ key: 'days', value: parts.days, label: text.days }] : []),
    { key: 'hours', value: parts.hours, label: text.hours },
    { key: 'minutes', value: parts.minutes, label: text.minutes },
    { key: 'seconds', value: parts.seconds, label: text.seconds },
  ]

  const shownLabel = label !== undefined && label !== null && label !== false && label !== ''
  const accessibleLabel =
    ariaLabel ?? (ariaLabelledBy === undefined && !shownLabel ? text.remaining : undefined)
  const labelledBy = ariaLabelledBy ?? (ariaLabel === undefined && shownLabel ? labelId : undefined)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (complete) {
      if (validTarget && completedTarget.current !== target) {
        completedTarget.current = target
        onCompleteRef.current?.()
      }

      return undefined
    }

    const timer = setInterval(() => {
      setTick((tick) => tick + 1)
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [complete, target, validTarget])

  return (
    <div
      {...props}
      ref={ref}
      role="timer"
      aria-label={accessibleLabel}
      aria-labelledby={labelledBy}
      className={classNames('m4x-countdown', `m4x-countdown--${size}`, className)}
    >
      {shownLabel && (
        <span id={labelId} className="m4x-countdown__label">
          {label}
        </span>
      )}
      <span className="m4x-countdown__units">
        {units.map((unit, index) => (
          <Fragment key={unit.key}>
            {index > 0 && (
              <span aria-hidden="true" className="m4x-countdown__separator">
                :
              </span>
            )}
            <span className="m4x-countdown__unit">
              <NumberFlow
                className="m4x-countdown__value"
                format={countFormat}
                value={unit.value}
              />
              <span className="m4x-countdown__unit-label">{unit.label}</span>
            </span>
          </Fragment>
        ))}
      </span>
    </div>
  )
})
