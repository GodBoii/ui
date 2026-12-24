import { Meter as BaseMeter } from '@base-ui/react/meter'
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { useLocale } from '../../internal/i18n/context.js'

import './meter-ring.css'

/** Diameter and stroke preset. */
export type MeterRingSize = 'small' | 'medium' | 'large'

/** What the amount means, which sets its color. */
export type MeterRingVariant = 'primary' | 'success' | 'danger'

/** Props for a ring that shows an amount within a known range. */
export type MeterRingProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'color' | 'role'> & {
  /** The amount. It is kept between `min` and `max`. */
  value: number
  /**
   * What the amount means. Defaults to `primary`.
   * @default `'primary'`
   */
  variant?: MeterRingVariant | undefined
  /**
   * How the number is written, as the options of `Intl.NumberFormat`. Defaults to a percent.
   * @default Percent
   */
  format?: Intl.NumberFormatOptions | undefined
  /** Visible label of the meter. Pass `aria-label` when there is none. */
  label?: ReactNode | undefined
  /** Language the number is written in. */
  locale?: Intl.LocalesArgument | undefined
  /**
   * Value of a full ring. Defaults to `100`.
   * @default `100`
   */
  max?: number | undefined
  /**
   * Value of an empty ring. Defaults to `0`.
   * @default `0`
   */
  min?: number | undefined
  /**
   * Shows the number in the middle of the ring.
   * @default `false`
   */
  showValue?: boolean | undefined
  /**
   * Diameter and stroke preset. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: MeterRingSize | undefined
}

/**
 * Renders a ring that shows how much of a known range an amount takes, such as the battery
 * level. It is the circular counterpart of `Meter`. It forwards its ref to the element with the
 * `meter` role. It is built on Base UI.
 */
export const MeterRing = forwardRef<HTMLDivElement, MeterRingProps>(function MeterRing(
  {
    className,
    format,
    label,
    locale: localeProp,
    max: maxProp = 100,
    min: minProp = 0,
    showValue = false,
    size = 'medium',
    value,
    variant = 'primary',
    ...props
  },
  ref,
) {
  const providedLocale = useLocale()
  const locale = localeProp ?? providedLocale
  const min = Number.isFinite(minProp) ? minProp : 0
  const max = Number.isFinite(maxProp) ? maxProp : 100
  const clampedValue = Math.min(Math.max(value, min), max)
  const range = max - min
  const rawPercentage = range > 0 ? ((clampedValue - min) / range) * 100 : 0
  const percentage = Number.isFinite(rawPercentage) ? Math.min(Math.max(rawPercentage, 0), 100) : 0
  const hasCenter = showValue || Boolean(label)

  return (
    <BaseMeter.Root
      {...props}
      {...omitUndefined({ format, locale })}
      ref={ref}
      className={classNames(
        'm4x-meter-ring',
        `m4x-meter-ring--${size}`,
        `m4x-meter-ring--${variant}`,
        className,
      )}
      max={max}
      min={min}
      value={clampedValue}
    >
      <svg className="m4x-meter-ring__svg" aria-hidden="true" focusable="false">
        <circle className="m4x-meter-ring__track" cx="50%" cy="50%" />
        <circle
          className="m4x-meter-ring__arc"
          cx="50%"
          cy="50%"
          pathLength={100}
          style={{ strokeDashoffset: 100 - percentage }}
        />
      </svg>
      {hasCenter && (
        <span className="m4x-meter-ring__center">
          {showValue && <BaseMeter.Value className="m4x-meter-ring__value" />}
          {label && <BaseMeter.Label className="m4x-meter-ring__label">{label}</BaseMeter.Label>}
        </span>
      )}
    </BaseMeter.Root>
  )
})
