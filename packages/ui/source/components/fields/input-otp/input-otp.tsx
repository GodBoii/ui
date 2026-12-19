import {
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  forwardRef,
  Fragment,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { Inline } from '../../layout/inline/index.js'
import { Field } from '../field/field.js'

import './input-otp.css'

/** Props for a one-time code input with an optional label, description, and error. */
export type InputOTPProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'children' | 'maxLength' | 'minLength' | 'onChange' | 'pattern' | 'size' | 'type' | 'value'
> & {
  /** Helper text associated with the input for assistive technologies. */
  description?: ReactNode | undefined
  /** Error message associated with the input; also marks it as invalid. */
  error?: ReactNode | undefined
  /**
   * Number of characters in each group, separated by a divider. The sizes must add up to
   * `length`; otherwise the characters are shown as one group.
   */
  groups?: readonly number[] | undefined
  /**
   * Marks the input as invalid even when no error is displayed.
   * @default `false`
   */
  invalid?: boolean | undefined
  /** Visible label associated with the input. */
  label?: ReactNode | undefined
  /**
   * Number of characters in the code. Defaults to 6.
   * @default `6`
   */
  length?: number | undefined
  /** Called when the code changes, with the characters entered so far. */
  onValueChange?: ((value: string) => void) | undefined
  /** Called once every character has been entered, with the complete code. */
  onComplete?: ((value: string) => void) | undefined
  /**
   * Regular expression source that every accepted character sequence must match. Defaults to digits only.
   * @default `'^\\d+$'`
   */
  pattern?: string | undefined
  /** Controlled code. Pair it with `onValueChange`. */
  value?: string | undefined
} & {
  /**
   * Keyboard shown on touch devices.
   * @default `'numeric'`
   */
  inputMode?: ComponentPropsWithoutRef<'input'>['inputMode'] | undefined
}

const digitsOnly = '^\\d+$'

/**
 * Where the selection of the input goes so that it always rests on a slot: at the end of the code,
 * or over the one character it is on.
 */
function settle(start: number, end: number, size: number, length: number): [number, number] {
  if (start !== end) {
    return [start, end]
  }

  if (start >= size) {
    return size < length ? [size, size] : [length - 1, length]
  }

  return [start, start + 1]
}

function resolveGroups(length: number, groups: readonly number[] | undefined): readonly number[] {
  if (groups?.every((size) => size > 0) && groups.reduce((sum, size) => sum + size, 0) === length) {
    return groups
  }

  return [length]
}

/**
 * Renders a one-time code as a row of single-character slots over one native input, so typing,
 * pasting, autofill, and password managers keep working. Forwards its ref to the native input.
 */
export const InputOTP = forwardRef<HTMLInputElement, InputOTPProps>(function InputOTP(
  {
    className,
    defaultValue,
    description,
    disabled,
    error,
    groups,
    id,
    invalid = false,
    inputMode = 'numeric',
    label,
    length = 6,
    onComplete,
    onValueChange,
    pattern = digitsOnly,
    readOnly,
    value,
    'aria-describedby': ariaDescribedBy,
    'aria-errormessage': ariaErrorMessage,
    'aria-invalid': ariaInvalid,
    autoComplete = 'one-time-code',
    onBlur,
    onFocus,
    onKeyDown,
    onPointerUp,
    onSelect,
    ...props
  },
  ref,
) {
  if (!Number.isInteger(length) || length < 1) {
    throw new RangeError('InputOTP length must be a positive integer.')
  }

  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId = description ? `${inputId}-description` : undefined
  const errorId = error ? `${inputId}-error` : undefined
  const ariaInvalidSet =
    ariaInvalid !== undefined && ariaInvalid !== false && ariaInvalid !== 'false'
  const invalidState = invalid || Boolean(error) || ariaInvalidSet
  const describedBy =
    [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(' ') || undefined
  const errorMessage = [ariaErrorMessage, errorId].filter(Boolean).join(' ') || undefined
  const invalidAttribute = invalid || Boolean(error) ? true : ariaInvalid
  const resolvedGroups = resolveGroups(length, groups)
  const accepts = useMemo(() => new RegExp(pattern), [pattern])
  const input = useRef<HTMLInputElement | null>(null)
  const slots = useRef<HTMLSpanElement | null>(null)
  const [typed, setTyped] = useState(typeof defaultValue === 'string' ? defaultValue : '')
  // Where the selection is while the input has focus, and null while it does not.
  const [selection, setSelection] = useState<readonly [number, number] | null>(null)
  const code = value ?? typed
  const previous = useRef(code)

  const select = (start: number, end: number) => {
    const element = input.current

    if (!element) {
      return
    }

    const [from, to] = settle(start, end, element.value.length, length)

    if (element.selectionStart !== from || element.selectionEnd !== to) {
      element.setSelectionRange(from, to)
    }

    setSelection((current) => (current?.[0] === from && current[1] === to ? current : [from, to]))
  }

  const settleSelection = () => {
    const element = input.current

    if (element && document.activeElement === element) {
      select(element.selectionStart ?? code.length, element.selectionEnd ?? code.length)
    }
  }

  // The caret goes back to the slot after a change, which would move it to the end of the text.
  useLayoutEffect(settleSelection, [code])

  useEffect(() => {
    if (code !== previous.current && previous.current.length < length && code.length === length) {
      onComplete?.(code)
    }

    previous.current = code
  }, [code, length, onComplete])

  const change = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value

    // The whole code must match, so a refused character leaves the code as it was.
    if (next.length > 0 && !accepts.test(next)) {
      return
    }

    setTyped(next)
    onValueChange?.(next)
  }

  const move = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)

    const at = selection?.[0] ?? code.length
    const targets: { [key: string]: number | undefined } = {
      ArrowLeft: Math.max(0, at - 1),
      ArrowRight: Math.min(code.length, at + 1),
      End: code.length,
      Home: 0,
    }
    const target = targets[event.key]

    if (!event.defaultPrevented && target !== undefined) {
      event.preventDefault()
      select(target, target)
    }
  }

  // A press on a slot puts the selection on it.
  const press = (event: PointerEvent<HTMLInputElement>) => {
    onPointerUp?.(event)

    const bands = Array.from(slots.current?.querySelectorAll('.m4x-input-otp__slot') ?? [])
    const index = bands.findIndex((band) => event.clientX < band.getBoundingClientRect().right)
    const target = Math.min(index === -1 ? code.length : index, code.length)

    select(target, target)
  }

  return (
    <Field
      data-invalid={invalidState || undefined}
      data-readonly={readOnly ? true : undefined}
      disabled={disabled}
      invalid={invalid || Boolean(error)}
    >
      {label && <Field.Label htmlFor={inputId}>{label}</Field.Label>}
      <span ref={slots} className={classNames('m4x-input-otp', className)} translate="no">
        {resolvedGroups.map((size, groupIndex) => {
          const start = resolvedGroups.slice(0, groupIndex).reduce((sum, item) => sum + item, 0)

          return (
            <Fragment key={start}>
              {groupIndex > 0 && <span className="m4x-input-otp__separator" aria-hidden="true" />}
              <Inline align="stretch" wrap={false} render={<span />}>
                {Array.from({ length: size }, (_, slotIndex) => {
                  const index = start + slotIndex
                  const char = code[index] ?? ''
                  const active =
                    selection !== null &&
                    (selection[0] === selection[1]
                      ? index === selection[0]
                      : index >= selection[0] && index < selection[1])

                  return (
                    <span
                      key={index}
                      className="m4x-input-otp__slot"
                      data-active={active || undefined}
                      data-filled={char ? true : undefined}
                    >
                      {char}
                      {active && !char && <span className="m4x-input-otp__caret" />}
                    </span>
                  )
                })}
              </Inline>
            </Fragment>
          )
        })}
        <input
          {...omitUndefined(props)}
          {...omitUndefined({ disabled, readOnly })}
          ref={(element) => {
            input.current = element

            if (typeof ref === 'function') {
              ref(element)
            } else if (ref) {
              ref.current = element
            }
          }}
          id={inputId}
          className="m4x-input-otp__input"
          type="text"
          value={code}
          maxLength={length}
          pattern={pattern}
          inputMode={inputMode}
          autoComplete={autoComplete}
          aria-describedby={describedBy}
          aria-invalid={invalidAttribute}
          aria-errormessage={errorMessage}
          onBlur={(event) => {
            onBlur?.(event)
            setSelection(null)
          }}
          onChange={change}
          onFocus={(event) => {
            onFocus?.(event)
            settleSelection()
          }}
          onKeyDown={move}
          onPointerUp={press}
          onSelect={(event) => {
            onSelect?.(event)
            settleSelection()
          }}
        />
      </span>
      {description && <Field.Description id={descriptionId}>{description}</Field.Description>}
      {error && (
        <Field.Error id={errorId} match aria-live="polite">
          {error}
        </Field.Error>
      )}
    </Field>
  )
})
