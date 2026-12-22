import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import {
  ComposerActions,
  ComposerAdd,
  ComposerAttachment,
  ComposerAttachments,
  ComposerInput,
  ComposerRoot,
  ComposerSubmit,
} from './parts/sections.js'
import type { ComposerProps } from './types.js'

import './composer.css'

export type {
  ComposerAddProps,
  ComposerAttachmentProps,
  ComposerAttachmentsProps,
  ComposerInputProps,
  ComposerProps,
  ComposerSubmitProps,
} from './types.js'

/**
 * The place where people write a message and send it. Enter sends and Shift and Enter start a new
 * line, except while an input method is composing text. While an answer is on its way, the send
 * button becomes a stop button. It gives the layout and the slots, and what goes in them is yours:
 * compose the field, the attachments, and the controls inside it.
 */
export interface ComposerComponent extends ForwardRefExoticComponent<
  ComposerProps & RefAttributes<HTMLFormElement>
> {
  /** The field where the message is written. It grows and shrinks smoothly with its text up to a limit. */
  Input: typeof ComposerInput
  /**
   * A row below the field for the controls you choose: the plus, your own buttons, a picker, and
   * send, which stays at the end.
   */
  Actions: typeof ComposerActions
  /** Sends the message, or stops the answer that is on its way. It is disabled while there is nothing to send. */
  Submit: typeof ComposerSubmit
  /**
   * A button with a plus, for whatever your app adds to a message. It does nothing by itself:
   * give it an `onClick`, or put it as the trigger of a menu with the options you choose, such as
   * uploading a file.
   */
  Add: typeof ComposerAdd
  /** The list of files that go with the message, above the field. */
  Attachments: typeof ComposerAttachments
  /** One file of the list, with a button to remove it. */
  Attachment: typeof ComposerAttachment
}

export const Composer: ComposerComponent = Object.assign(ComposerRoot, {
  Input: ComposerInput,
  Actions: ComposerActions,
  Submit: ComposerSubmit,
  Add: ComposerAdd,
  Attachments: ComposerAttachments,
  Attachment: ComposerAttachment,
})
