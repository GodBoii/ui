import type { HTMLAttributes, ReactNode } from 'react'

/** Available sizes for a dial. */
export type DialSize = 'small' | 'medium' | 'large'

/** Props for a rotary dial that chooses a number in a range. */
export type DialProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  | 'aria-valuemax'
  | 'aria-valuemin'
  | 'aria-valuenow'
  | 'children'
  | 'defaultValue'
  | 'onChange'
  | 'role'
> & {
  /** Helper text associated with the dial for assistive technologies. */
  description?: ReactNode | undefined
  /**
   * Value selected initially when the dial is uncontrolled. Defaults to `min`.
   * @default `min`
   */
  defaultValue?: number | undefined
  /**
   * Disables interaction with the dial. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Message associated with an invalid dial. */
  error?: ReactNode | undefined
  /** Options used to format numeric values with `Intl.NumberFormat`. */
  format?: Intl.NumberFormatOptions | undefined
  /** Form identifier when the dial is submitted. */
  form?: string | undefined
  /** Returns a display and accessible value string for each numeric value. */
  formatValue?: ((value: number) => string) | undefined
  /**
   * Marks the dial as invalid even when no error is displayed. Defaults to `false`.
   * @default `false`
   */
  invalid?: boolean | undefined
  /** Visible label associated with the dial. */
  label?: ReactNode | undefined
  /**
   * Larger keyboard increment for Page Up and Page Down. Defaults to `10`.
   * @default `10`
   */
  largeStep?: number | undefined
  /** Locale passed to `Intl.NumberFormat`. */
  locale?: Intl.LocalesArgument | undefined
  /**
   * Maximum allowed value. Defaults to `100`.
   * @default `100`
   */
  max?: number | undefined
  /**
   * Minimum allowed value. Defaults to `0`.
   * @default `0`
   */
  min?: number | undefined
  /** Form name used when the dial is submitted. */
  name?: string | undefined
  /** Called with the new numeric value when the dial changes. */
  onValueChange?: ((value: number) => void) | undefined
  /** Called when the value is committed after an interaction. */
  onValueCommitted?: ((value: number) => void) | undefined
  /**
   * Disables interaction without removing the current value from forms. Defaults to `false`.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /**
   * Marks the dial as required for assistive technology. Defaults to `false`.
   * @default `false`
   */
  required?: boolean | undefined
  /**
   * Displays the current value beside the label. Defaults to `false`.
   * @default `false`
   */
  showValue?: boolean | undefined
  /**
   * Visual size of the dial. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: DialSize | undefined
  /**
   * Distance between selectable values. Defaults to `1`.
   * @default `1`
   */
  step?: number | undefined
  /** Current value when the dial is controlled. */
  value?: number | undefined
}
