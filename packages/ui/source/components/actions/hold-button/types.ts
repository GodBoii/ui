import type { ReactNode } from 'react'

import type { ButtonProps, ButtonVariant } from '../button/button.js'

/** Available hold button sizes. */
export type HoldButtonSize = 'small' | 'medium' | 'large'

/** Props for {@link HoldButton}, in addition to the attributes of its button. */
export type HoldButtonProps = Omit<
  ButtonProps,
  'children' | 'disabled' | 'loading' | 'render' | 'size' | 'variant'
> & {
  /** Visible content and accessible name of the button. */
  children?: ReactNode | undefined
  /**
   * Visual appearance. Defaults to `primary`.
   * @default `'primary'`
   */
  variant?: ButtonVariant | undefined
  /**
   * Visual size. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: HoldButtonSize | undefined
  /**
   * Disables the button and cancels a hold in progress. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * How long the button must be held before it confirms, in milliseconds. Defaults to `800`.
   * @default `800`
   */
  duration?: number | undefined
  /** Called when the button has been held for `duration`. */
  onConfirm?: (() => void) | undefined
}
