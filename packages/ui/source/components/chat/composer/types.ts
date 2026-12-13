import type {
  FormHTMLAttributes,
  HTMLAttributes,
  LiHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

import type { ButtonProps } from '../../actions/button/button.js'

/** Props for {@link Composer}, in addition to native `form` attributes. */
export type ComposerProps = Omit<
  FormHTMLAttributes<HTMLFormElement>,
  'defaultValue' | 'onSubmit'
> & {
  /**
   * Called with the text, without the space around it, when someone sends it. The composer then
   * clears itself: in controlled mode it calls `onValueChange` with an empty text.
   */
  onSubmit: (value: string) => void
  /** The text in controlled mode. */
  value?: string | undefined
  /** The initial text in uncontrolled mode. */
  defaultValue?: string | undefined
  /** Called when the text changes. */
  onValueChange?: ((value: string) => void) | undefined
  /**
   * Whether an answer is on its way. The send button becomes a stop button that calls `onStop`,
   * and nothing is sent until it ends.
   * @default `false`
   */
  busy?: boolean | undefined
  /** Called when someone presses the stop button while `busy`. */
  onStop?: (() => void) | undefined
  /**
   * Whether the composer cannot be used.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Whether an empty text can be sent, as when the message is only attachments.
   * @default `false`
   */
  allowEmpty?: boolean | undefined
  /**
   * Whether Enter sends and Shift and Enter start a new line. When `false`, Enter starts a new
   * line and Ctrl or Cmd and Enter sends.
   * @default `true`
   */
  submitOnEnter?: boolean | undefined
}

/** Props for {@link Composer.Input}, in addition to native `textarea` attributes. */
export type ComposerInputProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'defaultValue' | 'disabled' | 'onChange' | 'rows' | 'value'
> & {
  /** Accessible name of the field. Defaults to the translated `Message`. */
  label?: string | undefined
}

/** Props for {@link Composer.Submit}, in addition to native `button` attributes. */
export type ComposerSubmitProps = Omit<
  ButtonProps,
  'children' | 'onClick' | 'size' | 'type' | 'variant'
> & {
  /** Accessible name of the button while it sends. Defaults to the translated `Send`. */
  label?: string | undefined
  /** Accessible name of the button while it stops. Defaults to the translated `Stop`. */
  stopLabel?: string | undefined
}

/** Props for {@link Composer.Attach}, in addition to native `button` attributes. */
export type ComposerAttachProps = Omit<
  ButtonProps,
  'children' | 'onClick' | 'size' | 'type' | 'variant'
> & {
  /** Called with the files people chose. */
  onFiles: (files: File[]) => void
  /** The kinds of file that can be chosen, as the `accept` of a native file input. */
  accept?: string | undefined
  /**
   * Whether more than one file can be chosen at once.
   * @default `true`
   */
  multiple?: boolean | undefined
  /** Accessible name of the button. Defaults to the translated `Attach files`. */
  label?: string | undefined
}

/** Props for {@link Composer.Attachments}, in addition to native `ul` attributes. */
export type ComposerAttachmentsProps = HTMLAttributes<HTMLUListElement>

/** Props for {@link Composer.Attachment}, in addition to native `li` attributes. */
export type ComposerAttachmentProps = LiHTMLAttributes<HTMLLIElement> & {
  /** The name of the file. It is shown unless `children` are given, and names the remove button. */
  name: string
  /** Called when someone removes the attachment. Without it, there is no remove button. */
  onRemove?: (() => void) | undefined
  /** Accessible name of the remove button. Defaults to the translated `Remove` with the name. */
  removeLabel?: string | undefined
}
