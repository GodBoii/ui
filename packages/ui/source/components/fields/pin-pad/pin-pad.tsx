import {
  type ComponentPropsWithoutRef,
  forwardRef,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { Delete, X } from '../../../icons/index.js'
import { Button } from '../../actions/button/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Field } from '../field/index.js'

import { messages } from './messages.js'

import './pin-pad.css'
import '../../internal/styles/visually-hidden.css'

/** Props for a numeric keypad that enters a PIN or code into a row of slots. */
export type PinPadProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  /** Visible label for the pad. Without it, pass `aria-label` to name the group. */
  label?: ReactNode | undefined
  /**
   * Number of digits in the code. Defaults to `4`.
   * @default `4`
   */
  length?: number | undefined
  /** Controlled code. Pair it with `onValueChange`. */
  value?: string | undefined
  /**
   * Code to start with when uncontrolled.
   * @default `''`
   */
  defaultValue?: string | undefined
  /** Called when the code changes, with the digits entered so far. */
  onValueChange?: ((value: string) => void) | undefined
  /** Called once when the code reaches `length`, with the complete code. */
  onComplete?: ((value: string) => void) | undefined
  /**
   * Hides the digits in the slots with dots. Defaults to `true`.
   * @default `true`
   */
  mask?: boolean | undefined
  /**
   * Disables every key. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
}

const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const

/**
 * Renders a numeric keypad for entering a PIN or code, with a row of slots that masks the digits
 * by default. Forwards its ref to the outer element.
 */
export const PinPad = forwardRef<HTMLDivElement, PinPadProps>(function PinPad(
  {
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    className,
    defaultValue = '',
    disabled = false,
    label,
    length = 4,
    mask = true,
    onComplete,
    onKeyDown,
    onValueChange,
    value,
    ...props
  },
  ref,
) {
  if (!Number.isInteger(length) || length < 1) {
    throw new RangeError('PinPad length must be a positive integer.')
  }

  const generatedId = useId()
  const labelId = label ? `${generatedId}-label` : undefined
  const [typed, setTyped] = useState(typeof defaultValue === 'string' ? defaultValue : '')
  const code = value ?? typed
  const complete = code.length >= length
  const text = useMessages(messages)
  const previous = useRef(code)
  const lastChars = useRef<string[]>([])

  useEffect(() => {
    for (let index = 0; index < code.length; index += 1) {
      const char = code[index]

      if (char) {
        lastChars.current[index] = mask ? '•' : char
      }
    }
  }, [code, mask])

  useEffect(() => {
    if (code !== previous.current && previous.current.length < length && code.length === length) {
      onComplete?.(code)
    }

    previous.current = code
  }, [code, length, onComplete])

  const change = (next: string) => {
    setTyped(next)
    onValueChange?.(next)
  }

  const append = (digit: string) => {
    if (disabled || code.length >= length) {
      return
    }

    change(code + digit)
  }

  const removeLast = () => {
    if (disabled || code.length === 0) {
      return
    }

    change(code.slice(0, -1))
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)

    if (event.defaultPrevented || disabled || event.ctrlKey || event.metaKey || event.altKey) {
      return
    }

    if (event.key.length === 1 && event.key >= '0' && event.key <= '9') {
      event.preventDefault()
      append(event.key)
    } else if (event.key === 'Backspace') {
      event.preventDefault()
      removeLast()
    }
  }

  let status = ''
  if (complete) {
    status = text.complete
  } else if (code.length > 0) {
    status = text.progress(code.length, length)
  }

  return (
    <Field
      {...props}
      ref={ref}
      className={classNames('m4x-pin-pad', className)}
      disabled={disabled}
      role="group"
      aria-label={label || ariaLabelledBy ? undefined : ariaLabel}
      aria-labelledby={label ? labelId : ariaLabelledBy}
      onKeyDown={handleKeyDown}
    >
      {label && (
        <Field.Label id={labelId} render={<span />}>
          {label}
        </Field.Label>
      )}
      <div className="m4x-pin-pad__body">
        <div className="m4x-pin-pad__display">
          <span className="m4x-pin-pad__slots" translate="no" aria-hidden="true">
            {Array.from({ length }, (_, index) => {
              const char = code[index] ?? ''
              let shown = ''
              if (char) {
                shown = mask ? '•' : char
              }

              let mark = shown
              if (mark === '') {
                mark = lastChars.current[index] ?? ''
              }

              return (
                <span
                  key={index}
                  className="m4x-pin-pad__slot"
                  data-char={mark || undefined}
                  data-filled={char ? '' : undefined}
                />
              )
            })}
          </span>
          <span
            className="m4x-pin-pad__status m4x-visually-hidden"
            role="status"
            aria-live="polite"
          >
            {status}
          </span>
        </div>
        <div className="m4x-pin-pad__keypad">
          {digits.map((digit) => (
            <Button
              key={digit}
              className="m4x-pin-pad__key"
              disabled={disabled || complete}
              size="large"
              variant="outline"
              onClick={() => {
                append(digit)
              }}
            >
              {digit}
            </Button>
          ))}
          <Button
            aria-label={text.deleteDigit}
            className="m4x-pin-pad__key"
            disabled={disabled || code.length === 0}
            size="large"
            variant="outline"
            onClick={removeLast}
          >
            <X />
          </Button>
          <Button
            className="m4x-pin-pad__key"
            disabled={disabled || complete}
            size="large"
            variant="outline"
            onClick={() => {
              append('0')
            }}
          >
            0
          </Button>
          <Button
            aria-label={text.backspace}
            className="m4x-pin-pad__key"
            disabled={disabled || code.length === 0}
            size="large"
            variant="outline"
            onClick={removeLast}
          >
            <Delete className="m4x-mirrored" />
          </Button>
        </div>
      </div>
    </Field>
  )
})
