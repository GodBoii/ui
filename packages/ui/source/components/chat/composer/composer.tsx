import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import {
  ComposerActions,
  ComposerAttach,
  ComposerAttachment,
  ComposerAttachments,
  ComposerInput,
  ComposerRoot,
  ComposerSubmit,
} from './parts/sections.js'
import type { ComposerProps } from './types.js'

import './composer.css'

export type {
  ComposerAttachmentProps,
  ComposerAttachmentsProps,
  ComposerAttachProps,
  ComposerInputProps,
  ComposerProps,
  ComposerSubmitProps,
} from './types.js'

/**
 * The place where people write a message and send it. Enter sends and Shift and Enter start a new
 * line, except while an input method is composing text. While an answer is on its way, the send
 * button becomes a stop button. Compose the field, attachments, and buttons inside it.
 */
export interface ComposerComponent extends ForwardRefExoticComponent<
  ComposerProps & RefAttributes<HTMLFormElement>
> {
  /** The field where the message is written. It grows with its text up to a limit. */
  Input: typeof ComposerInput
  /** A row below the field for buttons, such as attach and send. */
  Actions: typeof ComposerActions
  /** Sends the message, or stops the answer that is on its way. It is disabled while there is nothing to send. */
  Submit: typeof ComposerSubmit
  /** A button that opens the file picker and passes the chosen files to `onFiles`. */
  Attach: typeof ComposerAttach
  /** The list of files that go with the message, above the field. */
  Attachments: typeof ComposerAttachments
  /** One file of the list, with a button to remove it. */
  Attachment: typeof ComposerAttachment
}

export const Composer: ComposerComponent = Object.assign(ComposerRoot, {
  Input: ComposerInput,
  Actions: ComposerActions,
  Submit: ComposerSubmit,
  Attach: ComposerAttach,
  Attachments: ComposerAttachments,
  Attachment: ComposerAttachment,
})
