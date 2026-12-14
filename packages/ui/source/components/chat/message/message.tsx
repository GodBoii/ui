import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import {
  MessageActions,
  MessageAvatar,
  MessageBody,
  MessageContent,
  MessageHeader,
  MessageParts,
  MessageRenderers,
  MessageRoot,
  MessageTime,
} from './parts/sections.js'
import type { MessageProps } from './types.js'

import './message.css'

export type {
  MessageFilePart,
  MessageFrom,
  MessageImagePart,
  MessagePart,
  MessagePartBase,
  MessagePartRenderer,
  MessagePartRenderers,
  MessagePartsProps,
  MessagePresence,
  MessageProps,
  MessageRenderersProps,
  MessageTextPart,
  MessageTimeProps,
  MessageVariant,
} from './types.js'

/**
 * One message of a conversation, from the person looking at it, from someone else, or from the
 * conversation itself. It holds no content of its own: compose the avatar, a header, and the
 * content, and show what the message is made of with `Message.Parts`.
 */
export interface MessageComponent extends ForwardRefExoticComponent<
  MessageProps & RefAttributes<HTMLDivElement>
> {
  /** Holds the avatar, beside the body and at its start. */
  Avatar: typeof MessageAvatar
  /** Stacks the header, the content, and the actions, on the side the message comes from. */
  Body: typeof MessageBody
  /** A line above the content for who sent it and when. */
  Header: typeof MessageHeader
  /** Writes the moment a message was sent in the language of the page, as a `time` element. */
  Time: typeof MessageTime
  /** The surface of the message, or its place on the page when the variant is `plain`. */
  Content: typeof MessageContent
  /**
   * Shows what a message is made of, one part after another. The `type` of each part picks the
   * renderer that shows it, so a part can be a text, a picture, or anything you register.
   */
  Parts: typeof MessageParts
  /**
   * Registers how types of parts are shown in every `Message.Parts` below it. Renderers given to
   * `Message.Parts` itself win.
   */
  Renderers: typeof MessageRenderers
  /** A row of buttons for the message, shown while it is hovered or holds the focus. */
  Actions: typeof MessageActions
}

export const Message: MessageComponent = Object.assign(MessageRoot, {
  Avatar: MessageAvatar,
  Body: MessageBody,
  Header: MessageHeader,
  Time: MessageTime,
  Content: MessageContent,
  Parts: MessageParts,
  Renderers: MessageRenderers,
  Actions: MessageActions,
})
