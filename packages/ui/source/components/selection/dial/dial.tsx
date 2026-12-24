import {
  type CSSProperties,
  forwardRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { useLocale } from '../../internal/i18n/context.js'
import { prefersRtl, usePointerDrag } from '../../internal/primitives/drag/index.js'
import { Inline } from '../../layout/inline/index.js'

import type { DialProps } from './types.js'

import './dial.css'

export type { DialProps, DialSize } from './types.js'

const ARC_START = -135
const ARC_SWEEP = 270
const ARC_RADIUS = 33
const ARC_LENGTH = (ARC_RADIUS * ARC_SWEEP * Math.PI) / 180
const ARC_RATIO = ARC_LENGTH / 100
const ARC_PATH = 'M 26.6655 73.3345 A 33 33 0 1 1 73.3345 73.3345'
const DRAG_THRESHOLD = 4

interface DialDragContext {
  startValue: number
}

function clampValue(value: number | undefined, min: number, max: number, step: number): number {
  const fallback = value !== undefined && Number.isFinite(value) ? value : min
  const clamped = Math.min(Math.max(fallback, min), max)
  const steps = Math.round((clamped - min) / step)
  const snapped = Math.min(Math.max(min + steps * step, min), max)

  return Number(snapped.toPrecision(12))
}

function getPointerAngle(control: HTMLElement, clientX: number, clientY: number): number | null {
  const rect = control.getBoundingClientRect()

  if (rect.width <= 0 || rect.height <= 0) {
    return null
  }

  const deltaX = clientX - (rect.left + rect.width / 2)
  const deltaY = clientY - (rect.top + rect.height / 2)

  if (Math.hypot(deltaX, deltaY) < Math.min(rect.width, rect.height) * 0.1) {
    return null
  }

  const angle = (Math.atan2(deltaX, -deltaY) * 180) / Math.PI

  return Math.min(ARC_START + ARC_SWEEP, Math.max(ARC_START, angle))
}

/**
 * Renders an accessible rotary dial for choosing a number in a range. The value
 * changes by pointer drag around the dial or with the keyboard, and the current
 * value is always available as text.
 */
export const Dial = forwardRef<HTMLDivElement, DialProps>(function Dial(
  {
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-valuetext': ariaValueText,
    className,
    defaultValue,
    description,
    disabled = false,
    error,
    format,
    form,
    formatValue,
    id,
    invalid = false,
    label,
    largeStep = 10,
    locale: localeProp,
    max = 100,
    min = 0,
    name,
    onValueChange,
    onValueCommitted,
    readOnly = false,
    required = false,
    showValue = false,
    size = 'medium',
    step = 1,
    style,
    value,
    ...props
  },
  ref,
) {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
    throw new RangeError('Dial min and max must be finite, with max >= min.')
  }

  if (!Number.isFinite(step) || step <= 0) {
    throw new RangeError('Dial step must be a finite positive number.')
  }

  const providedLocale = useLocale()
  const locale = localeProp ?? providedLocale
  const generatedId = useId()
  const dialId = id ?? generatedId
  const descriptionPresent =
    description !== undefined && description !== null && description !== false
  const descriptionId = descriptionPresent ? `${dialId}-description` : undefined
  const errorPresent = error !== undefined && error !== null && error !== false
  const errorId = errorPresent ? `${dialId}-error` : undefined
  const describedBy =
    [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(' ') || undefined
  const invalidState =
    invalid ||
    errorPresent ||
    (ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false')
  const fixedState = min === max
  const labelPresent = label !== undefined && label !== null && label !== false
  const [uncontrolledValue, setUncontrolledValue] = useState(() =>
    clampValue(defaultValue ?? min, min, max, step),
  )
  const currentValue = clampValue(value ?? uncontrolledValue, min, max, step)
  const numberFormat = new Intl.NumberFormat(locale, format)
  const formattedValue = formatValue?.(currentValue) ?? numberFormat.format(currentValue)
  const labelId = labelPresent ? `${dialId}-label` : undefined
  const resolvedLabelledBy = ariaLabelledBy ?? (ariaLabel === undefined ? labelId : undefined)
  const resolvedAriaLabel = resolvedLabelledBy === undefined ? ariaLabel : undefined
  const effectiveDisabled = disabled || fixedState
  const fraction = max === min ? 0 : (currentValue - min) / (max - min)
  const angle = ARC_START + fraction * ARC_SWEEP
  const customProperties: CssCustomProperties = {
    '--_dial-angle': `${String(angle)}deg`,
    '--_dial-arc': String(ARC_RATIO),
    '--_dial-fraction': String(fraction),
  }
  const rootStyle: CSSProperties & CssCustomProperties = { ...customProperties, ...style }
  const controlRef = useRef<HTMLDivElement | null>(null)
  const candidateRef = useRef<number | undefined>(undefined)
  const [moving, setMoving] = useState(false)
  const drag = usePointerDrag()

  useEffect(() => {
    if (effectiveDisabled || readOnly) {
      drag.cancel()
    }
  }, [drag, effectiveDisabled, readOnly])

  function emitChange(next: number): void {
    if (value === undefined) {
      setUncontrolledValue(next)
    }

    onValueChange?.(next)
  }

  function valueAt(clientX: number, clientY: number): number | null {
    const control = controlRef.current

    if (!control) {
      return null
    }

    const pointerAngle = getPointerAngle(control, clientX, clientY)

    if (pointerAngle === null) {
      return null
    }

    const nextValue = min + ((pointerAngle - ARC_START) / ARC_SWEEP) * (max - min)

    return clampValue(nextValue, min, max, step)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (effectiveDisabled || readOnly) {
      return
    }

    const rtl = prefersRtl(event.currentTarget)
    let nextValue: number

    switch (event.key) {
      case 'ArrowRight':
        nextValue = clampValue(currentValue + (rtl ? -step : step), min, max, step)
        break
      case 'ArrowLeft':
        nextValue = clampValue(currentValue + (rtl ? step : -step), min, max, step)
        break
      case 'ArrowUp':
        nextValue = clampValue(currentValue + step, min, max, step)
        break
      case 'ArrowDown':
        nextValue = clampValue(currentValue - step, min, max, step)
        break
      case 'PageUp':
        nextValue = clampValue(currentValue + largeStep, min, max, step)
        break
      case 'PageDown':
        nextValue = clampValue(currentValue - largeStep, min, max, step)
        break
      case 'Home':
        nextValue = clampValue(min, min, max, step)
        break
      case 'End':
        nextValue = clampValue(max, min, max, step)
        break
      default:
        return
    }

    event.preventDefault()

    if (nextValue === currentValue) {
      return
    }

    emitChange(nextValue)
    onValueCommitted?.(nextValue)
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>): void {
    if (effectiveDisabled || readOnly || event.button !== 0 || !event.isPrimary) {
      return
    }

    const control = controlRef.current

    if (!control) {
      return
    }

    control.focus({ preventScroll: true })
    const startValue = currentValue
    candidateRef.current = startValue
    drag.start<DialDragContext>(event, {
      context: { startValue },
      threshold: DRAG_THRESHOLD,
      onActivate: () => {
        setMoving(true)
      },
      onMove: (_context, pointerEvent) => {
        const nextValue = valueAt(pointerEvent.clientX, pointerEvent.clientY)

        if (nextValue === null || nextValue === candidateRef.current) {
          return
        }

        candidateRef.current = nextValue
        emitChange(nextValue)
      },
      onDrop: (context) => {
        setMoving(false)

        if (candidateRef.current !== undefined && candidateRef.current !== context.startValue) {
          onValueCommitted?.(candidateRef.current)
        }
      },
      onCancel: (context) => {
        setMoving(false)

        if (candidateRef.current !== undefined && candidateRef.current !== context.startValue) {
          candidateRef.current = context.startValue
          emitChange(context.startValue)
        }
      },
    })
  }

  function handleClick(event: MouseEvent<HTMLDivElement>): void {
    if (drag.consumeClickSuppression()) {
      event.preventDefault()
      return
    }

    if (effectiveDisabled || readOnly) {
      return
    }

    const nextValue = valueAt(event.clientX, event.clientY)

    if (nextValue === null || nextValue === currentValue) {
      return
    }

    emitChange(nextValue)
    onValueCommitted?.(nextValue)
  }

  return (
    <div
      {...props}
      ref={ref}
      id={dialId}
      className={classNames(
        'm4x-dial',
        `m4x-dial--${size}`,
        fixedState && 'm4x-dial--fixed',
        className,
      )}
      data-disabled={effectiveDisabled ? '' : undefined}
      data-invalid={invalidState ? '' : undefined}
      data-moving={moving ? '' : undefined}
      data-readonly={readOnly ? '' : undefined}
      style={rootStyle}
    >
      {(labelPresent || showValue) && (
        <Inline
          className="m4x-dial__header"
          gap={3}
          wrap={false}
          align="baseline"
          justify="between"
        >
          {labelPresent && (
            <span className="m4x-dial__label" id={labelId}>
              {label}
            </span>
          )}
          {showValue && <output className="m4x-dial__value">{formattedValue}</output>}
        </Inline>
      )}
      {descriptionPresent && (
        <span className="m4x-dial__description" id={descriptionId}>
          {description}
        </span>
      )}
      {errorPresent && (
        <span className="m4x-dial__error" id={errorId}>
          {error}
        </span>
      )}
      <div
        ref={controlRef}
        className="m4x-dial__control"
        role="slider"
        tabIndex={effectiveDisabled ? -1 : 0}
        aria-label={resolvedAriaLabel}
        aria-labelledby={resolvedLabelledBy}
        aria-describedby={describedBy}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={currentValue}
        aria-valuetext={ariaValueText ?? formattedValue}
        aria-disabled={effectiveDisabled || undefined}
        aria-readonly={readOnly || undefined}
        aria-invalid={invalidState || undefined}
        aria-required={required || undefined}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
      >
        <svg className="m4x-dial__svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <path className="m4x-dial__track" d={ARC_PATH} />
          <path className="m4x-dial__indicator" d={ARC_PATH} />
        </svg>
        <span className="m4x-dial__thumb-orbit" aria-hidden="true">
          <span className="m4x-dial__thumb" />
        </span>
      </div>
      {name && (
        <input
          type="hidden"
          name={name}
          value={String(currentValue)}
          form={form}
          disabled={disabled}
        />
      )}
    </div>
  )
})
