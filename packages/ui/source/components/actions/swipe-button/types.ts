import type { HTMLAttributes, ReactNode } from 'react'

import type { ButtonVariant } from '../button/button.js'

/** Available swipe button sizes. */
export type SwipeButtonSize = 'small' | 'medium' | 'large'

/** Color the handle turns to when the swipe is confirmed. */
export type SwipeButtonTone = 'normal' | 'danger' | 'success'

/** Props for {@link SwipeButton}, in addition to the attributes of its wrapper. */
export type SwipeButtonProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onClick'> & {
  /** Label that names the action and stays visible while dragging and loading. */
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
  size?: SwipeButtonSize | undefined
  /**
   * Disables dragging, pressing, and the busy state. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Keeps the handle at the end with a spinner and blocks interaction while the confirmed action
   * runs. Defaults to `false`.
   * @default `false`
   */
  loading?: boolean | undefined
  /**
   * Icon inside the handle. Defaults to a right chevron.
   * @default ChevronRight icon
   */
  icon?: ReactNode | undefined
  /**
   * Color the handle turns to when confirmed. `normal` keeps the handle color (white in light
   * mode, black in dark mode); `danger` and `success` use their status colors. Defaults to
   * `normal`.
   * @default `'normal'`
   */
  tone?: SwipeButtonTone | undefined
  /**
   * Called when the handle is dragged past the threshold, clicked, or activated from the keyboard.
   * The handle shows the confirmed color and a check for a moment, then returns.
   */
  onConfirm?: (() => void) | undefined
}
